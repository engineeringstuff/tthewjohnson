import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = fileURLToPath(new URL('..', import.meta.url));
const projects = JSON.parse(await readFile(join(root, 'src/lib/projects.json'), 'utf8'));
const assetsDir = join(root, 'static/images/projects');
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const onlyArg = args.find((arg) => arg.startsWith('--only='));
const only = onlyArg ? onlyArg.slice('--only='.length).toLowerCase() : null;

const selected = projects.filter(
	(project) =>
		project.image && project.link && (!only || project.title.toLowerCase().includes(only))
);

if (selected.length === 0) {
	console.error('No matching projects with both an image and a link.');
	process.exit(1);
}

function convertToWebp(png, webp) {
	let result = spawnSync(
		'cwebp',
		['-quiet', '-q', '82', '-m', '6', '-resize', '1200', '750', png, '-o', webp],
		{ stdio: 'pipe' }
	);
	if (result.status === 0) {
		return;
	}

	result = spawnSync('magick', [png, '-resize', '1200x750!', '-quality', '82', webp], {
		stdio: 'pipe'
	});
	if (result.status === 0) {
		return;
	}

	throw new Error('Could not convert to WebP. Install cwebp or ImageMagick with WebP support.');
}

async function main() {
	await mkdir(assetsDir, { recursive: true });
	if (!dryRun) {
		const hasCwebp = spawnSync('cwebp', ['-version'], { stdio: 'ignore' }).status === 0;
		const hasMagick = spawnSync('magick', ['-version'], { stdio: 'ignore' }).status === 0;
		if (!hasCwebp && !hasMagick) {
			throw new Error('Install cwebp or ImageMagick to convert screenshots to WebP.');
		}
	}

	const tempDir = await mkdtemp(join(tmpdir(), 'project-screenshots-'));
	let browser;
	let failures = 0;

	try {
		browser = await chromium.launch();
		for (const project of selected) {
			const slug = basename(project.image, '.webp');
			const png = join(tempDir, `${slug}.png`);
			const webp = join(assetsDir, `${slug}.webp`);
			const context = await browser.newContext({
				viewport: { width: 1440, height: 900 }
			});
			const page = await context.newPage();

			try {
				const response = await page.goto(project.link, {
					waitUntil: 'domcontentloaded',
					timeout: 60_000
				});
				if (response && response.status() >= 400) {
					throw new Error(`HTTP ${response.status()}`);
				}

				const expectedHost = new URL(project.link).hostname.replace(/^www\./, '');
				const actualHost = new URL(page.url()).hostname.replace(/^www\./, '');
				if (actualHost !== expectedHost) {
					throw new Error(`redirected to ${actualHost}`);
				}

				await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
				await page.waitForTimeout(3_000);

				const title = (await page.title()).trim() || 'untitled';
				if (
					/just a moment|access denied|attention required|verify you are human|are you a robot|before you continue/i.test(
						title
					)
				) {
					throw new Error(`challenge page: ${title}`);
				}
				const textLength = await page.evaluate(() => document.body.innerText.trim().length);
				if (textLength < 50) {
					throw new Error('page looks empty');
				}

				await page.screenshot({ path: png, fullPage: false });
				const { size } = await stat(png);
				if (size < 10_000) {
					throw new Error('screenshot looks blank');
				}

				if (dryRun) {
					console.log(`Would update ${project.title} (${title})`);
				} else {
					convertToWebp(png, webp);
					console.log(`Updated ${project.title} (${title})`);
				}
			} catch (error) {
				failures += 1;
				console.warn(`Skipped ${project.title}: ${error.message}`);
			} finally {
				await context.close();
			}
		}
	} finally {
		await browser?.close();
		if (failures === 0 && !dryRun) {
			await rm(tempDir, { recursive: true, force: true });
		} else {
			console.log(`Screenshots kept in ${tempDir} for inspection.`);
		}
	}

	if (!dryRun) {
		const missing = selected.filter((project) => {
			const slug = basename(project.image, '.webp');
			return !existsSync(join(assetsDir, `${slug}.webp`));
		});
		if (missing.length > 0) {
			console.error(
				`Missing screenshots for: ${missing.map((project) => project.title).join(', ')}`
			);
			process.exitCode = 1;
		}
	}

	const captured = selected.length - failures;
	console.log(`\n${dryRun ? 'Dry run: ' : ''}${captured}/${selected.length} screenshots captured.`);
	if (failures > 0) {
		console.log(
			'Failed sites kept their existing images where available; missing targets are reported above.'
		);
	}
}

main().catch((error) => {
	console.error(`Screenshot capture failed: ${error.message}`);
	if (/Executable doesn't exist|browserType\.launch/.test(error.message)) {
		console.error('Run `npx playwright install chromium` and try again.');
	}
	process.exitCode = 1;
});
