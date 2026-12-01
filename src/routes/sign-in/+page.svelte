<script lang="ts">
	import { enhance } from '$app/forms';
	import AuthForm from '$lib/AuthForm.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Sign in</title>
</svelte:head>

<h1>Sign in</h1>

<form method="POST" use:enhance>
	<AuthForm email={form?.email} error={form?.error} submit="Sign in" autocomplete="current-password" />
</form>

<p>No account yet? <a href="/sign-up">Sign up</a></p>
