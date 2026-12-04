import { readFile } from 'node:fs/promises';

const siteConfig = JSON.parse(
	await readFile(new URL('../src/lib/siteConfig.json', import.meta.url), 'utf8')
);

const SITE_URL = siteConfig.siteUrl;
const KEY = siteConfig.indexNowKey;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const SITEMAP_PATH = '.svelte-kit/cloudflare/client/sitemap.xml';
const MAX_URLS_PER_REQUEST = 10_000;

function parseSitemap(xml) {
	const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.trim());
	return [...new Set(urls)];
}

async function getSitemapUrls() {
	try {
		return parseSitemap(await readFile(SITEMAP_PATH, 'utf8'));
	} catch {
		const response = await fetch(`${SITE_URL}/sitemap.xml`);
		if (!response.ok) {
			throw new Error(
				`Could not read ${SITEMAP_PATH} or fetch the live sitemap (${response.status})`
			);
		}
		return parseSitemap(await response.text());
	}
}

async function verifyKeyFile() {
	const expected = `${KEY}.txt`;
	const body = await readFile(`static/${expected}`, 'utf8').catch(() => null);
	if (body === null || body.trim() !== KEY) {
		throw new Error(`static/${expected} must exist and contain ${KEY}`);
	}
}

function chunk(urls, size) {
	const chunks = [];
	for (let index = 0; index < urls.length; index += size) {
		chunks.push(urls.slice(index, index + size));
	}
	return chunks;
}

async function main() {
	await verifyKeyFile();

	const { origin } = new URL(SITE_URL);
	const host = new URL(SITE_URL).host;
	const keyLocation = `${origin}/${KEY}.txt`;
	const args = process.argv.slice(2);
	const dryRun = args.includes('--dry-run');
	const requested = args
		.filter((arg) => !arg.startsWith('-'))
		.map((url) => new URL(url, SITE_URL).href);
	const urls = requested.length > 0 ? requested : await getSitemapUrls();

	if (urls.length === 0) {
		throw new Error('No URLs to submit');
	}

	if (dryRun) {
		console.log(`Would submit ${urls.length} URL(s) to ${ENDPOINT}:`);
		for (const url of urls) {
			console.log(url);
		}
		return;
	}

	const offsite = urls.filter((url) => new URL(url).host !== host);
	if (offsite.length > 0) {
		throw new Error(`URLs must belong to ${host}: ${offsite.join(', ')}`);
	}

	let submitted = 0;
	for (const urlList of chunk(urls, MAX_URLS_PER_REQUEST)) {
		const response = await fetch(ENDPOINT, {
			method: 'POST',
			headers: { 'content-type': 'application/json; charset=utf-8' },
			body: JSON.stringify({ host, key: KEY, keyLocation, urlList })
		});

		if (!response.ok) {
			const detail = await response.text();
			throw new Error(`IndexNow rejected ${urlList.length} URL(s): ${response.status} ${detail}`);
		}

		submitted += urlList.length;
	}

	console.log(`IndexNow accepted ${submitted} URL(s) for ${host}`);
}

main().catch((error) => {
	console.error(`IndexNow submission failed: ${error.message}`);
	process.exitCode = 1;
});
