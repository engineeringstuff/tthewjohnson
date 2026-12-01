<script lang="ts">
	import AuthorSidebar from '#lib/AuthorSidebar.svelte';

	let { children } = $props();
</script>

<AuthorSidebar />
<div class="md:w-2/3 sm:px-8 px-2">
	{@render children()}
</div>
