<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	{@render children()}
</main>

<style>
	:global(body) {
		margin: 0;
		font-family: system-ui, sans-serif;
		line-height: 1.5;
		color: #222;
		background: #fafafa;
	}

	main {
		max-width: 32rem;
		margin: 3rem auto;
		padding: 0 1rem;
	}

	:global(input, button) {
		font: inherit;
		padding: 0.5rem 0.75rem;
		border: 1px solid #ccc;
		border-radius: 0.375rem;
	}

	:global(button) {
		cursor: pointer;
		color: white;
		background: #2563eb;
		border-color: #2563eb;
	}

	:global(button.link) {
		padding: 0;
		border: none;
		color: #2563eb;
		background: none;
	}

	:global(.error) {
		color: #b91c1c;
	}
</style>
