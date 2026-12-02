<script lang="ts">
	import { resolve } from '$app/paths';
	import type { RouteId } from '$app/types';
	import { getPosts } from '#lib/blog';
	import Seo from '#lib/Seo.svelte';
	import siteMetaData from '#lib/siteMetaData';

	const posts = getPosts();
</script>

<Seo
	title="Blog | Matt Johnson"
	description={`${siteMetaData.author}'s blog: leadership, software engineering and architecture.`}
/>

<div class="content">
	<h1>Blog</h1>
	<ul class="blog-posts">
		{#each posts as { title, url, date, displayDate, description } (url)}
			<li>
				<a href={resolve<RouteId>(url as RouteId)}>
					{title}
				</a>
				<time datetime={date}>{displayDate}</time>
				<p>{description}</p>
			</li>
		{/each}
	</ul>
</div>
