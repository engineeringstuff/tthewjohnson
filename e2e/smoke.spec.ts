import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const siteConfig = JSON.parse(
	readFileSync(new URL('../src/lib/siteConfig.json', import.meta.url), 'utf8')
) as { siteUrl: string };

test('home renders with SEO tags', async ({ page }) => {
	const response = await page.goto('/');
	expect(response?.status()).toBe(200);
	await expect(page).toHaveTitle('Matt Johnson | AI & technology consulting');
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		'href',
		`${siteConfig.siteUrl}/`
	);
	await expect(page.locator('meta[name="description"]')).toHaveCount(1);
	await expect(page.getByRole('link', { name: 'Book a 20-minute intro' }).first()).toHaveAttribute(
		'href',
		'https://calendly.com/tech-expert/intro?a2=Intro+call'
	);
	const aiHref = await page
		.getByRole('link', { name: /Assess an AI opportunity/ })
		.getAttribute('href');
	expect(aiHref).not.toBeNull();
	expect(new URL(aiHref as string, page.url()).pathname).toBe('/services/ai');
});

test('blog lists posts newest first', async ({ page }) => {
	await page.goto('/blog');
	expect(await page.locator('.post-list li').count()).toBeGreaterThanOrEqual(10);
	const firstHref = await page.locator('.post-list a').first().getAttribute('href');
	expect(firstHref).not.toBeNull();
	expect(new URL(firstHref as string, page.url()).pathname).toBe('/blog/low-performing-teams');
});

test('post page has canonical and social metadata', async ({ page }) => {
	await page.goto('/blog/hello-world');
	await expect(page).toHaveTitle('Why I Decided to Start a New Blog | Matt Johnson');
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		'href',
		`${siteConfig.siteUrl}/blog/hello-world`
	);
	await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
		'content',
		`${siteConfig.siteUrl}/og.jpg`
	);
	await expect(page.locator('meta[name="description"]')).toHaveCount(1);
});

test('theme toggle updates and persists', async ({ page }) => {
	await page.goto('/');
	const html = page.locator('html');
	await expect(html).not.toHaveClass(/dark/);
	await page.getByRole('button', { name: 'Switch to dark theme' }).click();
	await expect(html).toHaveClass(/dark/);
	expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');
	await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#151011');
	await page.reload();
	await expect(html).toHaveClass(/dark/);
});

test('services page renders the featured engagement', async ({ page }) => {
	const response = await page.goto('/services');
	expect(response?.status()).toBe(200);
	await expect(page).toHaveTitle('Services | Matt Johnson');
	await expect(page.getByRole('heading', { level: 1 })).toContainText('Practical help');
	await expect(page.locator('#technology-direction-review')).toBeVisible();
	await expect(page.getByRole('link', { name: 'Ask about the review' })).toHaveAttribute(
		'href',
		'https://calendly.com/tech-expert/intro?a2=Technology+Direction+Review'
	);
});

test('domain page leads with its primary service and shows selected work', async ({ page }) => {
	const response = await page.goto('/services/ai');
	expect(response?.status()).toBe(200);
	await expect(page).toHaveTitle('Assess an AI opportunity | Matt Johnson');
	await expect(page.getByRole('heading', { level: 1 })).toContainText('Assess an AI opportunity');
	await expect(page.getByText("How I've helped")).toBeVisible();
	await expect(page.getByText('AI build-vs-buy review')).toBeVisible();
	await expect(page.getByText('Mirrexa.ai').first()).toBeVisible();
	await expect(page.getByText('Gaston.ai').first()).toBeVisible();
	await expect(page.getByRole('link', { name: 'Book a 20-minute intro' }).first()).toHaveAttribute(
		'href',
		'https://calendly.com/tech-expert/intro?a2=Assess+an+AI+opportunity'
	);
	await expect(page.getByRole('link', { name: 'Ask about this' }).first()).toHaveAttribute(
		'href',
		'https://calendly.com/tech-expert/intro?a2=AI+build-vs-buy+review'
	);
});

test('projects page lists projects with images', async ({ page }) => {
	const response = await page.goto('/projects');
	expect(response?.status()).toBe(200);
	await expect(page).toHaveTitle('Projects | Matt Johnson');
	await expect(page.getByRole('link', { name: 'Projects' })).toBeVisible();
	const cards = page.locator('article');
	await expect(cards).toHaveCount(11);
	await expect(cards.first().getByRole('heading', { level: 2 })).toHaveText('Mirrexa');
	await expect(cards.first().getByRole('img')).toHaveAttribute('alt', 'Mirrexa homepage');
	await expect(cards.last().getByRole('heading', { level: 2 })).toHaveText('HiFiFu');
	await expect(cards.last().getByRole('img')).toHaveAttribute('alt', 'HiFiFu homepage');
});

test('unknown route returns 404', async ({ page }) => {
	const response = await page.goto('/does-not-exist');
	expect(response?.status()).toBe(404);
});

test('page loads without console errors', async ({ page }) => {
	const errors: string[] = [];
	page.on('console', (message) => {
		if (message.type() === 'error') {
			errors.push(message.text());
		}
	});
	page.on('pageerror', (error) => errors.push(error.message));
	await page.goto('/');
	await page.waitForLoadState('networkidle');
	expect(errors).toEqual([]);
});
