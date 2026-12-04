<script lang="ts">
	import { resolve } from '$app/paths';
	import BookingLink from '#lib/BookingLink.svelte';
	import Seo from '#lib/Seo.svelte';
	import ArrowUpRight from '#lib/icons/ArrowUpRight.svelte';
	import CurvedArrow from '#lib/icons/CurvedArrow.svelte';
	import Sparkle from '#lib/icons/Sparkle.svelte';
	import Strokes from '#lib/icons/Strokes.svelte';
	import Underline from '#lib/icons/Underline.svelte';
	import { featuredService, serviceColors, serviceDomains } from '#lib/services';
	import siteMetaData from '#lib/siteMetaData';
</script>

<Seo title={siteMetaData.title} description={siteMetaData.description} />

<section class="mx-auto max-w-[1180px] px-6 pt-10 sm:pt-16 lg:pt-20">
	<div class="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
		<div class="relative">
			<Sparkle class="absolute -top-8 right-0 hidden h-12 w-12 text-accent sm:block" />
			<h1
				class="font-heading text-[1.8rem] leading-[0.94] font-black tracking-[-0.045em] min-[360px]:text-[2.2rem] sm:text-[clamp(2.8rem,5.2vw,4.4rem)]"
			>
				Make the hard
				<br class="hidden sm:block" />
				technology calls
				<br class="hidden sm:block" />
				<span class="whitespace-nowrap">
					with
					<span class="relative inline-block">
						confidence.
						<Underline class="absolute -bottom-2 left-0 h-3 w-full text-accent" />
					</span>
				</span>
			</h1>
			<p class="mt-6 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl dark:text-cream/75">
				{siteMetaData.description}
			</p>
			<div class="relative mt-8 inline-flex">
				<BookingLink />
				<CurvedArrow class="absolute -top-2 -right-28 hidden h-24 w-28 text-coral lg:block" />
			</div>
		</div>

		<div class="relative mx-auto w-full max-w-md lg:max-w-none">
			<Strokes class="absolute -top-6 -right-4 h-10 w-10 text-ink sm:-right-6 dark:text-cream" />
			<div class="overflow-hidden rounded-[2rem] border-2 border-ink bg-peach">
				<img
					src={siteMetaData.author_image}
					alt="Portrait of Matt Johnson"
					width="900"
					height="900"
					loading="eager"
					class="block aspect-square h-full w-full object-cover"
				/>
			</div>
			<p class="mt-4 text-center text-sm font-semibold text-ink/70 sm:text-base dark:text-cream/70">
				Matt Johnson · CTO, AI & data platforms
			</p>
		</div>
	</div>
</section>

<div class="mt-14 border-y-2 border-ink/70 dark:border-cream/20">
	<div
		class="mx-auto flex max-w-[1180px] flex-col gap-4 px-6 py-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left"
	>
		<p class="text-lg font-bold sm:text-xl">Led 819 engineers at DWP, UK Government</p>
		<span class="hidden h-6 w-px bg-ink/30 sm:block dark:bg-cream/20"></span>
		<p class="text-lg font-bold sm:text-xl">
			Worked with the UK Cabinet Office on AI coding adoption
		</p>
	</div>
</div>

<section class="mx-auto max-w-[1180px] px-6 pt-12">
	<div
		class="grid gap-8 rounded-3xl border-2 border-ink bg-lavender p-6 text-ink sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
	>
		<div>
			<p class="eyebrow">{featuredService.eyebrow}</p>
			<h2
				class="mt-3 font-heading text-4xl leading-[0.95] font-black tracking-tight sm:text-5xl lg:text-6xl"
			>
				{featuredService.title}
			</h2>
			<p class="mt-5 max-w-lg text-lg leading-relaxed text-ink/80">{featuredService.summary}</p>
			<a
				href={resolve('/services#technology-direction-review')}
				class="mt-6 inline-flex items-center gap-2 py-2.5 font-bold underline decoration-2 underline-offset-4"
			>
				Ask about the review
				<ArrowUpRight class="h-4 w-4" />
			</a>
		</div>
		<div class="lg:border-l-2 lg:border-ink/25 lg:pl-10">
			<h3 class="font-heading text-3xl font-black">What you get</h3>
			<ul class="mt-4 divide-y divide-ink/25">
				{#each featuredService.includes as item (item)}
					<li class="py-4 text-lg leading-snug text-ink/90">{item}</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<section class="mx-auto max-w-[1180px] px-6 py-16 sm:py-20">
	<div class="flex items-end gap-4">
		<h2 class="font-heading text-4xl leading-[0.95] font-black tracking-tight sm:text-5xl">
			Other ways I can help
		</h2>
		<Sparkle class="mb-1 hidden h-10 w-10 text-accent sm:block" />
	</div>

	<div class="mt-8 grid gap-4 sm:grid-cols-2">
		{#each serviceDomains as service (service.slug)}
			<a
				href={resolve('/services/[domain]', { domain: service.slug })}
				class={`group relative flex min-h-[170px] flex-col justify-between rounded-2xl border-2 border-ink p-6 text-ink transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--color-ink)] dark:hover:shadow-[5px_5px_0_0_var(--color-cream)] ${serviceColors[service.color]}`}
			>
				<span class="eyebrow">{service.eyebrow}</span>
				<h3 class="mt-6 font-heading text-2xl leading-tight font-black sm:text-3xl">
					{service.primary.title}
				</h3>
				<ArrowUpRight
					class="absolute top-5 right-5 h-6 w-6 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
				/>
			</a>
		{/each}
	</div>
</section>
