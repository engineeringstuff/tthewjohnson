<script lang="ts">
	import { page } from '$app/state';
	import siteMetaData from '#lib/siteMetaData';

	interface Props {
		title: string;
		description: string;
		type?: 'website' | 'article';
	}

	let { title, description, type = 'website' }: Props = $props();

	const url = $derived(`${siteMetaData.siteUrl}${page.url.pathname}`);
	const image = $derived(`${siteMetaData.siteUrl}${siteMetaData.image}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={siteMetaData.title} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={siteMetaData.author} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
</svelte:head>
