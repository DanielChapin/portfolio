<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { tv, type VariantProps } from 'tailwind-variants';
	import { cn } from 'tailwind-variants';

	const sectionVars = tv({
		base: 'w-full',
		variants: {
			height: {
				screen: 'min-h-dvh',
				auto: 'h-min'
			}
		},
		defaultVariants: {
			height: 'auto'
		}
	});

	interface Props extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof sectionVars> {}

	let { children, class: className, height, ...rest }: Props = $props();
</script>

<div class={cn(sectionVars({ height }), className)} {...rest}>
	{@render children?.()}
</div>
