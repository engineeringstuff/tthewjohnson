<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import { formatDate } from '#lib/format';

	let { title = '', description = '', date = '', children } = $props();
</script>

<Seo title={`${title} | Matt Johnson`} {description} type="article" />

<article>
	<header class="border-b border-ink/15 pb-8 dark:border-cream/15">
		<p class="eyebrow">Writing</p>
		<h1 class="mt-3 font-heading text-4xl leading-[1.02] font-black tracking-tight sm:text-5xl">
			{title}
		</h1>
		<time datetime={date} class="mt-4 block text-sm font-semibold text-ink/65 dark:text-cream/65">
			{formatDate(date)}
		</time>
	</header>
	<div class="blog mt-10">
		{@render children()}
	</div>
</article>
