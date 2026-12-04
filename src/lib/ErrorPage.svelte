<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowUpRight from '#lib/icons/ArrowUpRight.svelte';

	interface Props {
		status: number;
	}

	let { status }: Props = $props();

	const title = $derived(status === 404 ? 'That page has moved on.' : 'Something went wrong.');
	const body = $derived(
		status === 404
			? "The page you're looking for doesn't exist. It may have moved, or the link may be out of date."
			: 'An unexpected error occurred. Try again, or head back to the homepage.'
	);
</script>

<svelte:head>
	<title>{status} | Matt Johnson</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="mx-auto max-w-[1180px] px-6 py-20 sm:py-28">
	<p class="eyebrow">Error {status}</p>
	<h1 class="mt-4 max-w-3xl font-heading text-4xl font-black tracking-tight sm:text-6xl">
		{title}
	</h1>
	<p class="mt-6 max-w-xl text-lg leading-relaxed text-ink/70 dark:text-cream/70">{body}</p>
	<div class="mt-8 flex flex-wrap items-center gap-4">
		<a
			href={resolve('/')}
			class="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-ink px-5 py-3 text-base font-bold text-cream transition hover:-translate-y-0.5 dark:border-cream dark:bg-cream dark:text-ink"
		>
			Back home
			<ArrowUpRight class="h-4 w-4" />
		</a>
		<a
			href={resolve('/blog')}
			class="inline-flex items-center gap-2 py-2.5 font-bold underline decoration-2 underline-offset-4"
		>
			Read the blog
			<ArrowUpRight class="h-4 w-4" />
		</a>
	</div>
</section>
