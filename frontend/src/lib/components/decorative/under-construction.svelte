<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
		/** Banner text. */
		text?: string;
		/** Background (stripe) speed in px/s. 0 = still. */
		stripeSpeed?: number;
		/** Foreground (text) speed in px/s. 0 = still. */
		textSpeed?: number;
		/** Scroll left-to-right instead of right-to-left (both layers). */
		reverse?: boolean;
		/** Width of a single stripe band in px (measured perpendicular to the stripe). */
		stripeWidth?: number;
	}

	let {
		text = 'UNDER CONSTRUCTION',
		stripeSpeed = 40,
		textSpeed = 80,
		reverse = false,
		stripeWidth = 24,
		class: className,
		...rest
	}: Props = $props();

	let containerW = $state(0);
	let itemW = $state(0);

	// Horizontal length of one black+yellow repeat for 45deg stripes.
	const period = $derived(2 * stripeWidth * Math.SQRT2);
	const stripeDuration = $derived(stripeSpeed > 0 ? period / stripeSpeed : 0);
	const textDuration = $derived(textSpeed > 0 && itemW > 0 ? itemW / textSpeed : 0);
	// Enough copies to cover the container, plus one to scroll in.
	const extraCopies = $derived(itemW > 0 ? Math.ceil(containerW / itemW) : 0);
</script>

<div
	role="marquee"
	aria-label={text}
	bind:clientWidth={containerW}
	class={cn('uc-root relative flex h-12 items-center overflow-hidden select-none', className)}
	class:uc-stripes-still={stripeDuration === 0}
	style:--uc-period="{period}px"
	style:--uc-stripe-w="{stripeWidth}px"
	style:--uc-stripe-duration="{stripeDuration}s"
	style:--uc-text-duration="{textDuration}s"
	style:--uc-item-w="{itemW}px"
	style:--uc-direction={reverse ? 'reverse' : 'normal'}
	{...rest}
>
	<div class="uc-track flex w-max whitespace-nowrap" class:uc-text-still={textDuration === 0}>
		<div class="uc-item px-6" bind:clientWidth={itemW}>
			<span class="uc-label">{text}</span>
		</div>
		{#each { length: extraCopies }, i (i)}
			<div class="uc-item px-6" aria-hidden="true">
				<span class="uc-label">{text}</span>
			</div>
		{/each}
	</div>
</div>

<style>
	.uc-root {
		--uc-yellow: var(--color-yellow-400, #facc15);
		background-color: var(--uc-yellow);
		background-image: repeating-linear-gradient(
			-45deg,
			var(--uc-yellow) 0 var(--uc-stripe-w),
			#000 var(--uc-stripe-w) calc(2 * var(--uc-stripe-w))
		);
		/* A square tile of side `period` holds whole stripe repeats, so it tiles seamlessly. */
		background-size: var(--uc-period) var(--uc-period);
		animation: uc-stripes var(--uc-stripe-duration) linear infinite var(--uc-direction);
	}

	.uc-track {
		animation: uc-text var(--uc-text-duration) linear infinite var(--uc-direction);
	}

	.uc-label {
		display: inline-block;
		padding: 0.125rem 0.75rem;
		background-color: var(--uc-yellow);
		border: 3px solid #000;
		color: #000;
		font-weight: 900;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.uc-stripes-still,
	.uc-text-still {
		animation: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.uc-root,
		.uc-track {
			animation: none;
		}
	}

	@keyframes uc-stripes {
		to {
			background-position-x: calc(-1 * var(--uc-period));
		}
	}

	@keyframes uc-text {
		to {
			transform: translateX(calc(-1 * var(--uc-item-w)));
		}
	}
</style>
