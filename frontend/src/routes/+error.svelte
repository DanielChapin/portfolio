<script lang="ts">
	import { onMount } from 'svelte';
	import Squares from '#lib/components/background/squares.svelte';

	let path = $state<string | undefined>(undefined);

	onMount(() => {
		path = window.location.pathname;
	});
</script>

<Squares class="text-green-900" />

<div class="flex min-h-dvh flex-col items-center justify-center">
	<p class="text-9xl">404...</p>
	{#if path}
		<p class="text-2xl">I don't know this "{path}"</p>
	{/if}
</div>
