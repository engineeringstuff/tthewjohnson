import { cp, readFile, rm, writeFile } from 'node:fs/promises';

const source = '.svelte-kit/cloudflare/client';
const destination = '.svelte-kit/preview/client';

await rm(destination, { recursive: true, force: true });
await cp(source, destination, { recursive: true });

const headersPath = `${destination}/_headers`;
const headers = await readFile(headersPath, 'utf8');
const stagedHeaders = headers.replace('/*\n', '/*\n  X-Robots-Tag: noindex\n');

if (stagedHeaders === headers) {
	throw new Error('Could not add the staging noindex header');
}

await writeFile(headersPath, stagedHeaders);
await writeFile(`${destination}/robots.txt`, 'User-agent: *\nDisallow: /\n');
