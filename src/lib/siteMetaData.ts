import siteConfig from './siteConfig.json';

export interface BlogPostMetadata {
	title: string;
	description: string;
	date: string;
}

export interface SiteMetaData {
	title: string;
	author: string;
	author_image: string;
	description: string;
	siteUrl: string;
	image: string;
	bookingUrl: string;
	bookingServiceParam: string;
	linkedin: string;
	github: string;
}

const siteMetaData: SiteMetaData = {
	title: 'Matt Johnson | AI & technology consulting',
	author: 'Matt Johnson',
	author_image: '/headshot.jpg',
	description:
		'I help CEOs and CTOs decide what to build, what to fix and where AI can earn its keep.',
	siteUrl: siteConfig.siteUrl,
	image: '/og.jpg',
	bookingUrl: 'https://calendly.com/tech-expert/intro',
	bookingServiceParam: 'a2',
	linkedin: 'https://www.linkedin.com/in/uk-ai-expert/',
	github: 'https://github.com/engineeringstuff'
};

export default siteMetaData;
