<script lang="ts">
	interface Props {
		class?: string;
	}

	let { class: className = '' }: Props = $props();
</script>

<svg class={className} viewBox="0 0 48 42" fill="none" aria-hidden="true">
	<path
		d="M8 31L13 18M23 35L27 20M38 30L41 15"
		stroke="currentColor"
		stroke-width="3"
		stroke-linecap="round"
	/>
</svg>
