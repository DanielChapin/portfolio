<script lang="ts">
	import { cn } from 'tailwind-variants';

	interface Props {
		cell?: number; // grid spacing in px
		radius?: number; // how far the effect reaches
		class?: string;
	}

	let { cell = 32, radius = 200, class: className }: Props = $props();

	let canvas: HTMLCanvasElement;

	$effect(() => {
		const c = cell;
		const r = radius;
		const ctx = canvas.getContext('2d')!;
		let w = 0,
			h = 0,
			color = '';
		let mouse = { x: -1e4, y: -1e4 };
		let frame = 0;

		function resize() {
			const dpr = window.devicePixelRatio || 1;
			w = canvas.clientWidth;
			h = canvas.clientHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			color = getComputedStyle(canvas).color;
			schedule();
		}

		function draw() {
			frame = 0;
			ctx.clearRect(0, 0, w, h);
			ctx.fillStyle = color;
			for (let y = c / 2; y < h; y += c) {
				for (let x = c / 2; x < w; x += c) {
					const d = Math.hypot(x - mouse.x, y - mouse.y);
					const t = Math.max(0, 1 - d / r); // 1 at the cursor, 0 beyond radius
					const size = c * (0.15 + 0.7 * t);
					ctx.fillRect(x - size / 2, y - size / 2, size, size);
				}
			}
		}

		function schedule() {
			if (!frame) frame = requestAnimationFrame(draw);
		}

		function onMove(e: PointerEvent) {
			const rect = canvas.getBoundingClientRect();
			mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
			schedule();
		}

		function onLeave() {
			mouse = { x: -1e4, y: -1e4 };
			schedule();
		}

		const ro = new ResizeObserver(resize);
		ro.observe(canvas);
		window.addEventListener('pointermove', onMove);
		document.documentElement.addEventListener('pointerleave', onLeave);

		return () => {
			ro.disconnect();
			cancelAnimationFrame(frame);
			window.removeEventListener('pointermove', onMove);
			document.documentElement.removeEventListener('pointerleave', onLeave);
		};
	});
</script>

<canvas
	bind:this={canvas}
	class={cn('pointer-events-none fixed inset-0 -z-10 size-full text-neutral-300', className)}
></canvas>
