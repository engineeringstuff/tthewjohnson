<script lang="ts">
	import { bookingUrl } from '#lib/booking';
	import ArrowUpRight from '#lib/icons/ArrowUpRight.svelte';

	type Variant = 'primary' | 'outline' | 'peach' | 'primary-on-light' | 'outline-on-light';

	interface Props {
		label?: string;
		variant?: Variant;
		class?: string;
		service?: string;
	}

	let {
		label = 'Book a 20-minute intro',
		variant = 'primary',
		class: className = '',
		service = 'Intro call'
	}: Props = $props();

	const href = $derived(bookingUrl(service));

	const variants: Record<Variant, string> = {
		primary:
			'border-ink bg-ink text-cream hover:-translate-y-0.5 dark:border-cream dark:bg-cream dark:text-ink',
		outline:
			'border-ink text-ink hover:bg-ink hover:text-cream dark:border-cream dark:text-cream dark:hover:bg-cream dark:hover:text-ink',
		'primary-on-light': 'border-ink bg-ink text-cream hover:-translate-y-0.5',
		'outline-on-light': 'border-ink text-ink hover:bg-ink hover:text-cream',
		peach: 'border-ink bg-peach text-ink hover:-translate-y-0.5'
	};
</script>

<a
	{href}
	target="_blank"
	rel="noreferrer"
	class={`inline-flex items-center justify-center gap-2 rounded-xl border-2 px-5 py-3 text-base font-bold leading-none transition ${variants[variant]} ${className}`}
>
	{label}
	<ArrowUpRight class="h-4 w-4" />
</a>
