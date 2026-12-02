<script lang="ts">
	interface Props {
		class?: string;
	}

	let { class: className = '' }: Props = $props();
</script>

<svg
	class={className}
	viewBox="0 0 300 18"
	preserveAspectRatio="none"
	fill="none"
	aria-hidden="true"
>
	<path
		d="M4 12C55 2 105 17 150 10C195 3 245 15 296 7"
		stroke="currentColor"
		stroke-width="6"
		stroke-linecap="round"
	/>
</svg>
