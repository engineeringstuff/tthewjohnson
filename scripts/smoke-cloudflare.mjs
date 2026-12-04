import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const root = fileURLToPath(new URL('..', import.meta.url));
const buildMarker = `${root}/.svelte-kit/cloudflare/client/index.html`;
const wranglerConfig = `${root}/.svelte-kit/cloudflare/wrangler.json`;
const port = Number(process.env.SMOKE_PORT ?? 8787);
const suppliedUrl = process.argv.slice(2).find((arg) => /^https?:\/\//.test(arg));
const base = (suppliedUrl ?? `http://127.0.0.1:${port}`).replace(/\/$/, '');
const projects = JSON.parse(
	await readFile(new URL('../src/lib/projects.json', import.meta.url), 'utf8')
);

let child;
let logs = '';

function assert(condition, message) {
	if (!condition) {
		throw new Error(message);
	}
}

async function request(path) {
	const response = await fetch(`${base}${path}`, { redirect: 'manual' });
	return { response, body: await response.text() };
}

async function expectStatus(path, status) {
	const result = await request(path);
	assert(
		result.response.status === status,
		`${path}: expected status ${status}, got ${result.response.status}`
	);
	return result;
}

function expectHeader(response, path, header, value) {
	assert(
		response.headers.get(header) === value,
		`${path}: expected ${header}: ${value}, got ${response.headers.get(header)}`
	);
}

function expectHeaderMatch(response, path, header, pattern) {
	assert(
		pattern.test(response.headers.get(header) ?? ''),
		`${path}: ${header} did not match ${pattern}: ${response.headers.get(header)}`
	);
}

async function expectUncachedNotFound(path) {
	const result = await expectStatus(path, 404);
	const cacheControl = result.response.headers.get('cache-control') ?? '';
	const maxAge = Number(cacheControl.match(/max-age=(\d+)/)?.[1] ?? 0);
	assert(
		!/immutable/.test(cacheControl) && maxAge === 0,
		`${path}: missing asset must not be cached (${cacheControl})`
	);
}

async function checkSite() {
	const home = await expectStatus('/', 200);
	expectHeader(home.response, '/', 'x-content-type-options', 'nosniff');
	expectHeader(home.response, '/', 'x-frame-options', 'DENY');
	expectHeader(home.response, '/', 'referrer-policy', 'strict-origin-when-cross-origin');
	expectHeader(home.response, '/', 'cross-origin-opener-policy', 'same-origin');
	expectHeaderMatch(home.response, '/', 'strict-transport-security', /max-age=31536000/);
	expectHeaderMatch(home.response, '/', 'content-security-policy', /frame-ancestors 'none'/);
	expectHeaderMatch(home.response, '/', 'permissions-policy', /camera=\(\)/);
	assert(home.body.includes('<title>Matt Johnson'), '/: missing prerendered title');
	assert(home.body.includes('http-equiv="content-security-policy"'), '/: missing CSP meta tag');

	const assetPath = home.body.match(/\/_app\/immutable\/[^"]+\.(?:js|css)/)?.[0];
	assert(assetPath, '/: could not find an immutable asset');
	const asset = await expectStatus(assetPath, 200);
	expectHeaderMatch(
		asset.response,
		assetPath,
		'cache-control',
		/immutable.*max-age=31536000|max-age=31536000.*immutable/
	);

	const fontPath = '/fonts/archivo/Archivo-Variable-latin.woff2';
	const font = await expectStatus(fontPath, 200);
	expectHeaderMatch(font.response, fontPath, 'cache-control', /max-age=604800/);
	assert(
		!/immutable/.test(font.response.headers.get('cache-control') ?? ''),
		`${fontPath}: unversioned fonts must not be immutable`
	);

	const image = await expectStatus('/headshot.jpg', 200);
	expectHeaderMatch(image.response, '/headshot.jpg', 'cache-control', /max-age=604800/);

	const projectsPage = await expectStatus('/projects', 200);
	assert(
		projectsPage.body.includes('<title>Projects | Matt Johnson</title>'),
		'/projects: missing prerendered title'
	);
	const projectCards = (projectsPage.body.match(/<article/g) ?? []).length;
	assert(
		projectCards === projects.length,
		`/projects: expected ${projects.length} cards, got ${projectCards}`
	);
	for (const project of projects) {
		if (!project.image) {
			continue;
		}
		const projectImage = await expectStatus(project.image, 200);
		expectHeaderMatch(projectImage.response, project.image, 'cache-control', /max-age=3600/);
	}

	await expectUncachedNotFound('/missing.jpg');
	await expectUncachedNotFound('/fonts/missing.woff2');
	await expectUncachedNotFound('/missing.txt');
	await expectUncachedNotFound('/images/projects/missing.webp');

	const missingPath = '/nested/does-not-exist';
	const missing = await expectStatus(missingPath, 404);
	assert(
		missing.body.includes('That page has moved on.'),
		`${missingPath}: static fallback did not render`
	);
	assert(
		missing.body.includes('name="robots" content="noindex"'),
		`${missingPath}: static fallback is missing noindex`
	);
	assert(
		missing.body.includes('<title>404 | Matt Johnson</title>'),
		`${missingPath}: static fallback is missing a title`
	);
	assert(
		missing.body.includes('href="/_app/'),
		`${missingPath}: static fallback must use absolute asset paths`
	);
	assert(
		!missing.body.includes('href="./'),
		`${missingPath}: static fallback has relative links that break at nested URLs`
	);

	const sitemap = await expectStatus('/sitemap.xml', 200);
	assert(
		(sitemap.response.headers.get('content-type') ?? '') === 'application/xml; charset=utf-8',
		`/sitemap.xml: wrong content type (${sitemap.response.headers.get('content-type')})`
	);
	assert(sitemap.body.includes('<urlset'), '/sitemap.xml: missing urlset');
	expectHeaderMatch(sitemap.response, '/sitemap.xml', 'cache-control', /max-age=3600/);

	const robots = await expectStatus('/robots.txt', 200);
	assert(robots.body.includes('Sitemap: https://'), '/robots.txt: missing sitemap');

	const post = await expectStatus('/blog/hello-world', 200);
	assert(
		post.body.includes('<title>Why I Decided to Start a New Blog | Matt Johnson</title>'),
		'/blog/hello-world: missing title'
	);

	console.log(`Cloudflare smoke checks passed for ${base}`);
}

async function waitForServer(timeout = 60_000) {
	const deadline = Date.now() + timeout;
	while (Date.now() < deadline) {
		if (child && child.exitCode !== null) {
			throw new Error(`wrangler dev exited with code ${child.exitCode}`);
		}
		try {
			const response = await fetch(`${base}/`, { redirect: 'manual' });
			if (response.status < 500) {
				return;
			}
		} catch {
			// Server is still starting.
		}
		await sleep(250);
	}
	throw new Error(`Timed out waiting for ${base}`);
}

async function startWrangler() {
	if (!existsSync(buildMarker) || !existsSync(wranglerConfig)) {
		throw new Error('Build output not found. Run `npm run build` before the smoke test.');
	}

	const localBin = `${root}/node_modules/.bin/wrangler`;
	const bin = existsSync(localBin) ? localBin : 'npx';
	const args = ['dev', '--config', wranglerConfig, '--port', String(port), '--log-level', 'error'];
	child = spawn(bin, existsSync(localBin) ? args : ['--no-install', 'wrangler', ...args], {
		cwd: root,
		env: { ...process.env, CI: 'true', BROWSER: 'none' },
		stdio: ['ignore', 'pipe', 'pipe']
	});
	child.stdout.on('data', (data) => (logs += data.toString()));
	child.stderr.on('data', (data) => (logs += data.toString()));
	child.on('error', (error) => (logs += `\n${error.message}`));

	await waitForServer();
}

async function stopWrangler() {
	if (!child || child.exitCode !== null) {
		return;
	}
	child.kill('SIGTERM');
	await Promise.race([
		new Promise((resolve) => child.once('exit', resolve)),
		sleep(5000).then(() => {
			if (child.exitCode === null) {
				child.kill('SIGKILL');
			}
		})
	]);
}

async function main() {
	try {
		if (!suppliedUrl) {
			await startWrangler();
		}
		await checkSite();
	} finally {
		await stopWrangler();
	}
}

main().catch((error) => {
	console.error(`Smoke test failed: ${error.message}`);
	if (logs) {
		console.error(logs.split('\n').slice(-30).join('\n'));
	}
	process.exitCode = 1;
});
