<script lang="ts">
	import { resolve } from '$app/paths';
	import BookingLink from '#lib/BookingLink.svelte';
	import Seo from '#lib/Seo.svelte';
	import ArrowUpRight from '#lib/icons/ArrowUpRight.svelte';
	import Sparkle from '#lib/icons/Sparkle.svelte';
	import { featuredService, serviceColors, serviceDomains } from '#lib/services';

	const steps = [
		{
			title: '20-minute intro',
			body: "Tell me what's on your plate. We'll work out whether a fixed-scope engagement is the right next step."
		},
		{
			title: 'Written proposal',
			body: 'You get a short scope, a fee and a timeline before any work starts.'
		},
		{
			title: 'Focused engagement',
			body: 'I do the interviews and analysis, then give you a written recommendation and a clear plan.'
		}
	];

	const goodFit = [
		'You have one decision that keeps getting deferred.',
		'You need an independent read before committing budget.',
		'You want a written recommendation, not a deck of options.',
		'You want to move quickly without hiring a full consultancy.'
	];
</script>

<Seo
	title="Services | Matt Johnson"
	description="Fixed-scope technology consulting for CEOs and CTOs: technology direction reviews, AI assessments, prototype scoping, government program recovery and engineering reviews."
/>

<section class="mx-auto max-w-[1180px] px-6 pt-12 sm:pt-16">
	<div class="max-w-4xl">
		<p class="eyebrow">Services</p>
		<h1
			class="mt-4 font-heading text-[clamp(2.8rem,6vw,5rem)] leading-[0.95] font-black tracking-[-0.04em]"
		>
			Practical help for hard technology decisions.
		</h1>
		<p class="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75 sm:text-xl dark:text-cream/75">
			Fixed-scope engagements for CEOs, CTOs and leadership teams. Start with a Technology Direction
			Review, or go deep in AI, innovation, government or engineering.
		</p>
		<p class="mt-4 text-sm font-semibold text-ink/65 dark:text-cream/65">
			Engagements are typically in the range of US$10,000 to US$50,000 depending on company or
			project size. The 20-minute intro is free.
		</p>
	</div>
</section>

<section
	id="technology-direction-review"
	class="mx-auto max-w-[1180px] scroll-mt-8 px-6 pt-12 sm:pt-16"
>
	<div
		class="grid gap-8 rounded-3xl border-2 border-ink bg-lavender p-6 text-ink sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
	>
		<div>
			<p class="eyebrow">{featuredService.eyebrow} · 2 weeks</p>
			<h2
				class="mt-3 font-heading text-4xl leading-[0.95] font-black tracking-tight sm:text-5xl lg:text-6xl"
			>
				{featuredService.title}
			</h2>
			<p class="mt-5 max-w-lg text-lg leading-relaxed text-ink/80">
				{featuredService.summary}
			</p>
			<p class="mt-5 max-w-lg leading-relaxed text-ink/75">{featuredService.description}</p>
			<p class="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-ink/75">Good for</p>
			<p class="mt-1 max-w-lg text-ink/80">{featuredService.goodFor}</p>
			<BookingLink
				variant="primary-on-light"
				label="Ask about the review"
				service="Technology Direction Review"
				class="mt-7"
			/>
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

<section class="mx-auto max-w-[1180px] px-6 pt-16">
	<p class="eyebrow">Where I help</p>
	<h2 class="mt-3 font-heading text-4xl font-black tracking-tight sm:text-5xl">
		Four areas of focus
	</h2>

	<div class="mt-8 grid gap-4 sm:grid-cols-2">
		{#each serviceDomains as domain (domain.slug)}
			<a
				href={resolve('/services/[domain]', { domain: domain.slug })}
				class={`group relative flex min-h-[220px] flex-col justify-between rounded-2xl border-2 border-ink p-6 text-ink transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--color-ink)] dark:hover:shadow-[5px_5px_0_0_var(--color-cream)] ${serviceColors[domain.color]}`}
			>
				<div class="flex items-start justify-between gap-4">
					<span class="eyebrow">{domain.eyebrow}</span>
					<ArrowUpRight
						class="h-6 w-6 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					/>
				</div>
				<div class="mt-8">
					<h3 class="font-heading text-2xl leading-tight font-black sm:text-3xl">
						{domain.primary.title}
					</h3>
					<p class="mt-3 max-w-md leading-relaxed text-ink/75">{domain.primary.summary}</p>
					<span
						class="mt-4 inline-flex items-center gap-1 text-sm font-bold underline decoration-2 underline-offset-4"
					>
						Explore {domain.eyebrow}
					</span>
				</div>
			</a>
		{/each}
	</div>
</section>

<section class="mx-auto max-w-[1180px] px-6 py-16 sm:py-20">
	<div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
		<div>
			<p class="eyebrow">Good fit</p>
			<h2 class="mt-3 font-heading text-4xl font-black tracking-tight sm:text-5xl">
				When this works best
			</h2>
			<Sparkle class="mt-6 hidden h-10 w-10 text-accent sm:block" />
		</div>
		<ul class="space-y-0">
			{#each goodFit as item, index (item)}
				<li
					class="flex items-start gap-4 border-t border-ink/15 py-4 text-lg leading-snug dark:border-cream/15"
				>
					<span
						class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-coral font-heading text-xs font-black text-ink"
					>
						0{index + 1}
					</span>
					<span>{item}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="mx-auto max-w-[1180px] px-6 pb-4">
	<h2 class="font-heading text-4xl font-black tracking-tight sm:text-5xl">How it works</h2>
	<div class="mt-8 grid gap-4 sm:grid-cols-3">
		{#each steps as step, index (step.title)}
			<div class="rounded-2xl border-2 border-ink bg-[#fffdf7] p-6 text-ink">
				<span
					class="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-coral font-heading text-sm font-black text-ink"
				>
					0{index + 1}
				</span>
				<h3 class="mt-4 font-heading text-xl font-black">{step.title}</h3>
				<p class="mt-2 leading-relaxed text-ink/75">{step.body}</p>
			</div>
		{/each}
	</div>
</section>
