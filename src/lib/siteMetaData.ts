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
	siteLogo: string;
	image: string;
	email: string;
	github: string;
	linkedin: string;
}

const siteMetaData: SiteMetaData = {
	title: 'Matt Johnson | an experienced leader in technology',
	author: 'Matt Johnson',
	author_image: '/author.jpg',
	slogan: 'an experienced leader in technology',
	siteUrl: 'https://ma.tthewjohnson.com',
	siteLogo: '/author.jpg',
	image: '/author.jpg',
	email: 'm@tthewjohnson.com',
	github: 'https://github.com/engineeringstuff',
	linkedin: 'https://www.linkedin.com/in/codingjohnson/'
};

export default siteMetaData;
