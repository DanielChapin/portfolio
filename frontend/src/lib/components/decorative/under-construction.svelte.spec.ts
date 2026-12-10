import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import UnderConstruction from './under-construction.svelte';

describe('under-construction.svelte', () => {
	it('renders the default text with an accessible marquee role', async () => {
		await render(UnderConstruction);

		const marquee = page.getByRole('marquee');
		await expect.element(marquee).toHaveAttribute('aria-label', 'UNDER CONSTRUCTION');
		await expect.element(page.getByText('UNDER CONSTRUCTION').first()).toBeVisible();
	});

	it('derives independent durations from stripeSpeed and textSpeed', async () => {
		const { container } = await render(UnderConstruction, {
			stripeSpeed: 10,
			textSpeed: 200,
			stripeWidth: 20
		});
		const root = container.querySelector<HTMLElement>('[role="marquee"]')!;

		await expect.poll(() => root.style.getPropertyValue('--uc-text-duration')).not.toBe('0s');

		const stripe = parseFloat(root.style.getPropertyValue('--uc-stripe-duration'));
		const textDur = parseFloat(root.style.getPropertyValue('--uc-text-duration'));
		expect(stripe).toBeCloseTo((2 * 20 * Math.SQRT2) / 10);
		expect(textDur).toBeGreaterThan(0);
		expect(stripe).not.toBeCloseTo(textDur);
	});

	it('stops a layer when its speed is 0', async () => {
		const { container } = await render(UnderConstruction, { stripeSpeed: 0, textSpeed: 0 });
		const root = container.querySelector<HTMLElement>('[role="marquee"]')!;
		const track = root.firstElementChild as HTMLElement;

		expect(getComputedStyle(root).animationName).toBe('none');
		expect(getComputedStyle(track).animationName).toBe('none');
	});
});
