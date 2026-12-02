<script lang="ts">
	interface Props {
		class?: string;
	}

	let { class: className = '' }: Props = $props();
</script>

<svg class={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
	<path
		d="M6 32L13 22M18 30L25 19M30 27L36 16"
		stroke="currentColor"
		stroke-width="2.5"
		stroke-linecap="round"
	/>
</svg>
