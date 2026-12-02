<script lang="ts">
	import { getPosts } from '#lib/blog';
	import Seo from '#lib/Seo.svelte';
	import ArrowUpRight from '#lib/icons/ArrowUpRight.svelte';

	const posts = getPosts();
</script>

<Seo
	title="Blog | Matt Johnson"
	description="Essays on technology leadership, software engineering, architecture and making better technology decisions."
/>

<section class="mx-auto max-w-[1180px] px-6 pt-12 sm:pt-16">
	<p class="eyebrow">Writing</p>
	<h1
		class="mt-4 max-w-4xl font-heading text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.96] font-black tracking-[-0.04em]"
	>
		Notes on technology leadership.
	</h1>
	<p class="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75 sm:text-xl dark:text-cream/75">
		Essays on building teams, architecture and making better technology decisions.
	</p>
	<p class="mt-3 max-w-2xl text-sm font-semibold text-ink/65 dark:text-cream/65">
		I publish occasionally. Most of my recent client work is under NDA, so new posts are infrequent.
	</p>
</section>

<section class="mx-auto max-w-[1180px] px-6 pt-10">
	<ul class="post-list border-b border-ink/15 dark:border-cream/15">
		{#each posts as { title, url, date, displayDate, description } (url)}
			<li class="border-t border-ink/15 dark:border-cream/15">
				<a href={url} class="group grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline">
					<div>
						<h2
							class="font-heading text-2xl font-black tracking-tight decoration-2 underline-offset-4 group-hover:underline sm:text-3xl"
						>
							{title}
						</h2>
						<p class="mt-2 max-w-2xl text-ink/65 dark:text-cream/65">{description}</p>
					</div>
					<div
						class="flex items-center gap-4 text-sm font-semibold text-ink/65 sm:justify-end dark:text-cream/65"
					>
						<time datetime={date}>{displayDate}</time>
						<ArrowUpRight
							class="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						/>
					</div>
				</a>
			</li>
		{/each}
	</ul>
</section>
