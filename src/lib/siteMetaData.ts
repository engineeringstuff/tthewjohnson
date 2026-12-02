export interface BlogPostMetadata {
	title: string;
	description: string;
	date: string;
}

export interface SiteMetaData {
	title: string;
	author: string;
	author_image: string;
	slogan: string;
	siteUrl: string;
	image: string;
	email: string;
}

const siteMetaData: SiteMetaData = {
	title: 'Matt Johnson | an experienced leader in technology',
	author: 'Matt Johnson',
	author_image: '/author.jpg',
	slogan: 'an experienced leader in technology',
	siteUrl: 'https://ma.tthewjohnson.com',
	image: '/og.jpg',
	email: 'm@tthewjohnson.com'
};

export default siteMetaData;
