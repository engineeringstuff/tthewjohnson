import { getPosts } from '#lib/blog';
import { projects } from '#lib/projects';
import { serviceDomains } from '#lib/services';
import siteMetaData from '#lib/siteMetaData';

export const prerender = true;

function escape(value: string) {
	return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function GET() {
	const pages: { url: string; lastmod?: string }[] = [
		'/',
		'/blog',
		'/about',
		'/services',
		...(projects.length > 0 ? ['/projects'] : []),
		...serviceDomains.map(({ slug }) => `/services/${slug}`)
	].map((url) => ({
		url
	}));

	const posts = getPosts().map(({ url, date }) => ({ url, lastmod: date }));
	const urls = [...pages, ...posts];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		({ url, lastmod }) =>
			`\t<url><loc>${escape(siteMetaData.siteUrl + url)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`
	)
	.join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: {
			'content-type': 'application/xml; charset=utf-8',
			'cache-control': 'public, max-age=3600'
		}
	});
}
