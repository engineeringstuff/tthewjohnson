<script lang="ts">
	import { resolve } from '$app/paths';

	let { children } = $props();
</script>

<div class="mx-auto max-w-3xl px-6 pt-10 sm:pt-14">
	<a
		href={resolve('/blog')}
		class="inline-flex items-center gap-2 py-3 text-sm font-bold text-ink/65 transition hover:text-ink dark:text-cream/65 dark:hover:text-cream"
	>
		<span aria-hidden="true">←</span>
		All writing
	</a>
	<div class="mt-8">
		{@render children()}
	</div>
</div>
