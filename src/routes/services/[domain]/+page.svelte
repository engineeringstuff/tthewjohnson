<script lang="ts">
	import { resolve } from '$app/paths';
	import BookingLink from '#lib/BookingLink.svelte';
	import { bookingUrl } from '#lib/booking';
	import Seo from '#lib/Seo.svelte';
	import ArrowUpRight from '#lib/icons/ArrowUpRight.svelte';
	import { serviceColors } from '#lib/services';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const domain = $derived(data.domain);
</script>

<Seo title={`${domain.primary.title} | Matt Johnson`} description={domain.primary.summary} />

<div class="mx-auto max-w-[1180px] px-6 pt-10 sm:pt-14">
	<a
		href={resolve('/services')}
		class="inline-flex items-center gap-2 py-3 text-sm font-bold text-ink/65 transition hover:text-ink dark:text-cream/65 dark:hover:text-cream"
	>
		<span aria-hidden="true">←</span>
		All services
	</a>
</div>

<section class="mx-auto max-w-[1180px] px-6 pt-8">
	<div
		class={`rounded-3xl border-2 border-ink p-6 text-ink sm:p-10 ${serviceColors[domain.color]}`}
	>
		<p class="eyebrow">{domain.eyebrow}</p>
		<h1
			class="mt-3 max-w-4xl font-heading text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.95] font-black tracking-[-0.04em]"
		>
			{domain.primary.title}
		</h1>
		<p class="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">
			{domain.primary.description}
		</p>

		<div class="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
			<div>
				<p class="text-xs font-bold uppercase tracking-[0.16em] text-ink/75">What you get</p>
				<ul class="mt-4 divide-y divide-ink/25">
					{#each domain.primary.includes as item (item)}
						<li class="py-3 text-lg leading-snug text-ink/90">{item}</li>
					{/each}
				</ul>
			</div>
			<div class="lg:border-l-2 lg:border-ink/25 lg:pl-10">
				<p class="text-xs font-bold uppercase tracking-[0.16em] text-ink/75">Good for</p>
				<p class="mt-2 leading-relaxed text-ink/80">{domain.primary.goodFor}</p>
				<BookingLink variant="primary-on-light" service={domain.primary.title} class="mt-6" />
			</div>
		</div>
	</div>
</section>

<p class="mx-auto mt-4 max-w-[1180px] px-6 text-sm font-semibold text-ink/65 dark:text-cream/65">
	Engagements are typically in the range of US$10,000 to US$50,000 depending on company or project
	size. The 20-minute intro is free.
</p>

<section class="mx-auto max-w-[1180px] px-6 pt-16">
	<p class="eyebrow">Selected work</p>
	<h2 class="mt-3 font-heading text-4xl font-black tracking-tight sm:text-5xl">How I've helped</h2>
	<p class="mt-3 max-w-2xl text-ink/65 dark:text-cream/65">
		Selected examples. Some private-sector names are anonymised.
	</p>

	<div class="mt-8">
		{#each domain.caseStudies as study (study.client)}
			<article
				class="grid gap-4 border-t border-ink/15 py-6 sm:grid-cols-[220px_1fr] dark:border-cream/15"
			>
				<div>
					<p class="eyebrow text-ink/65 dark:text-cream/65">{study.sector}</p>
					<h3 class="mt-2 font-heading text-xl font-black">{study.client}</h3>
				</div>
				<div class="space-y-3 leading-relaxed text-ink/75 dark:text-cream/75">
					<p>
						<strong class="font-bold text-ink dark:text-cream">Challenge.</strong>
						{study.challenge}
					</p>
					<p>
						<strong class="font-bold text-ink dark:text-cream">What I did.</strong>
						{study.work}
					</p>
					<p>
						<strong class="font-bold text-ink dark:text-cream">Outcome.</strong>
						{study.outcome}
					</p>
				</div>
			</article>
		{/each}
	</div>
</section>

<section class="mx-auto max-w-[1180px] px-6 pt-16">
	<p class="eyebrow">More in {domain.eyebrow}</p>
	<h2 class="mt-3 font-heading text-4xl font-black tracking-tight sm:text-5xl">
		Other ways I can help
	</h2>

	<div class="mt-8 grid gap-4 sm:grid-cols-2">
		{#each domain.additional as service (service.title)}
			<div class="flex flex-col rounded-2xl border-2 border-ink bg-[#fffdf7] p-6 text-ink">
				<h3 class="font-heading text-xl font-black">{service.title}</h3>
				<p class="mt-2 leading-relaxed text-ink/75">{service.summary}</p>
				<ul class="mt-4 space-y-2 text-sm text-ink/75">
					{#each service.includes as item (item)}
						<li class="flex items-start gap-2">
							<span
								class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40"
								aria-hidden="true"
							></span>
							<span>{item}</span>
						</li>
					{/each}
				</ul>
				<a
					href={bookingUrl(service.title)}
					target="_blank"
					rel="noreferrer"
					class="mt-auto inline-flex items-center gap-2 py-3 text-sm font-bold underline decoration-2 underline-offset-4"
				>
					Ask about this
					<ArrowUpRight class="h-4 w-4" />
				</a>
			</div>
		{/each}
	</div>
</section>
