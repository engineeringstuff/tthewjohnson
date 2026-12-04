<script lang="ts">
	import { version } from '$app/env';
	import Seo from '#lib/Seo.svelte';
	import ArrowUpRight from '#lib/icons/ArrowUpRight.svelte';
	import { projects } from '#lib/projects';
</script>

<Seo
	title="Projects | Matt Johnson"
	description="Products, tools and standards Matt Johnson has helped build."
/>

<svelte:head>
	{#if projects.length === 0}
		<meta name="robots" content="noindex" />
	{/if}
</svelte:head>

<section class="mx-auto max-w-[1180px] px-6 pt-12 sm:pt-16">
	<p class="eyebrow">Projects</p>
	<h1
		class="mt-4 max-w-4xl font-heading text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.96] font-black tracking-[-0.04em]"
	>
		Products, tools and standards I've helped build.
	</h1>
	<p class="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75 sm:text-xl dark:text-cream/75">
		A collection of products, experiments and open-source work outside client engagements.
	</p>
</section>

{#if projects.length === 0}
	<section class="mx-auto max-w-[1180px] px-6 pt-10">
		<p class="rounded-2xl border-2 border-ink bg-[#fffdf7] p-6 text-ink">
			I'm putting the list together. Check back soon.
		</p>
	</section>
{:else}
	<section class="mx-auto max-w-[1180px] px-6 pt-10">
		<div class="grid gap-4 sm:grid-cols-2">
			{#each projects as project (project.title)}
				<article class="flex flex-col rounded-2xl border-2 border-ink bg-[#fffdf7] p-6 text-ink">
					{#if project.image}
						<img
							src={`${project.image}?v=${encodeURIComponent(version)}`}
							alt={project.imageAlt ?? `${project.title} screenshot`}
							width="1200"
							height="750"
							loading="lazy"
							decoding="async"
							class="mb-5 aspect-[8/5] w-full rounded-xl border-2 border-ink/15 object-cover"
						/>
					{/if}
					<div class="flex items-start justify-between gap-4">
						<h2 class="font-heading text-2xl leading-tight font-black">{project.title}</h2>
						{#if project.status}
							<span
								class="shrink-0 rounded-full border border-ink/20 px-2.5 py-1 text-xs font-bold"
							>
								{project.status}
							</span>
						{/if}
					</div>
					<p class="mt-3 leading-relaxed text-ink/75">{project.description}</p>
					{#if project.highlights?.length}
						<ul class="mt-4 space-y-2 text-sm text-ink/75">
							{#each project.highlights as highlight (highlight)}
								<li class="flex items-start gap-2">
									<span
										class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40"
										aria-hidden="true"
									></span>
									<span>{highlight}</span>
								</li>
							{/each}
						</ul>
					{/if}
					{#if project.tech?.length}
						<ul class="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
							{#each project.tech as tech (tech)}
								<li class="rounded-full border border-ink/20 px-2.5 py-1 text-xs font-semibold">
									{tech}
								</li>
							{/each}
						</ul>
					{/if}
					<div class="mt-auto flex flex-wrap gap-4 pt-5 text-sm font-bold">
						{#if project.link}
							<a
								href={project.link}
								target="_blank"
								rel="noreferrer"
								class="inline-flex items-center gap-1 underline decoration-2 underline-offset-4"
							>
								Visit
								<ArrowUpRight class="h-3.5 w-3.5" />
							</a>
						{/if}
						{#if project.repository}
							<a
								href={project.repository}
								target="_blank"
								rel="noreferrer"
								class="inline-flex items-center gap-1 underline decoration-2 underline-offset-4"
							>
								Code
								<ArrowUpRight class="h-3.5 w-3.5" />
							</a>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</section>
{/if}
