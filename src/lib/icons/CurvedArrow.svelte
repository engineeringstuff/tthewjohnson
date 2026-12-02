<script lang="ts">
	interface Props {
		class?: string;
	}

	let { class: className = '' }: Props = $props();
</script>

<svg class={className} viewBox="0 0 110 90" fill="none" aria-hidden="true">
	<path d="M8 80C38 80 58 62 62 30" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
	<path
		d="M46 38L64 26L72 48"
		stroke="currentColor"
		stroke-width="3"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</svg>
