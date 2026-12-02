import { formatDate } from '#lib/format';
import type { BlogPostMetadata } from '#lib/siteMetaData';

export interface BlogPost extends BlogPostMetadata {
	url: string;
	displayDate: string;
}

const modules = import.meta.glob<BlogPostMetadata>('/src/routes/blog/\\(posts\\)/*/+page.md', {
	eager: true,
	query: '?metadata',
	import: 'metadata'
});

export function getPosts(): BlogPost[] {
	return Object.entries(modules)
		.map(([path, metadata]) => {
			if (!metadata.title || !metadata.description || !metadata.date) {
				throw new Error(`Invalid post metadata in ${path}`);
			}
			return {
				...metadata,
				url: `/blog/${path.split('/(posts)/')[1].replace('/+page.md', '')}`,
				displayDate: formatDate(metadata.date)
			};
		})
		.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}
