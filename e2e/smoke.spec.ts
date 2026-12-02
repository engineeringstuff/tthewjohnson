import { expect, test } from '@playwright/test';

test('home renders with SEO tags', async ({ page }) => {
	const response = await page.goto('/');
	expect(response?.status()).toBe(200);
	await expect(page).toHaveTitle('Matt Johnson | an experienced leader in technology');
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		'href',
		'https://ma.tthewjohnson.com/'
	);
	await expect(page.locator('meta[name="description"]')).toHaveCount(1);
});

test('blog lists posts newest first', async ({ page }) => {
	await page.goto('/blog');
	expect(await page.locator('.blog-posts li').count()).toBeGreaterThanOrEqual(10);
	await expect(page.locator('.blog-posts a').first()).toHaveAttribute(
		'href',
		'/blog/low-performing-teams'
	);
});

test('post page has canonical and social metadata', async ({ page }) => {
	await page.goto('/blog/hello-world');
	await expect(page).toHaveTitle("Matt Johnson's Blog - Why I Decided to Start a New Blog");
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		'href',
		'https://ma.tthewjohnson.com/blog/hello-world'
	);
	await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
		'content',
		'https://ma.tthewjohnson.com/og.jpg'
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
	await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#111827');
	await page.reload();
	await expect(html).toHaveClass(/dark/);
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
