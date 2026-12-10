<script lang="ts">
	import Section from '#lib/components/wrappers/section.svelte';
	import Squares from '#lib/components/background/squares.svelte';
</script>

<!-- Hero section -->
<Section height="screen" class="flex flex-col items-center justify-center">
	<Squares class="absolute text-accent" />
	<p class="text-8xl"><span class="text-green-800"><b><u>Daniel Chapin</u></b></span>.</p>
	<div class="grid text-6xl" style:grid-template-columns="1.5em 1fr">
		<span class="text-muted-foreground"></span>
		<span>AI-Native Builder</span>
		<span class="text-muted-foreground">&&</span>
		<span>Fullstack Developer</span>
		<span class="text-muted-foreground">&&</span>
		<span>Entrepreneur</span>
	</div>
</Section>
