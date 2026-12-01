<script lang="ts">
	import Seo from '#lib/Seo.svelte';

	let { title = '', description = '', children } = $props();
</script>

<Seo title={`Matt Johnson's Blog - ${title}`} {description} type="article" />

<article class="blog">
	{@render children()}
</article>
