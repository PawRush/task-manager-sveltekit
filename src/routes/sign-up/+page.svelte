<script lang="ts">
	import { enhance } from '$app/forms';
	import AuthForm from '#lib/AuthForm.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Sign up</title>
</svelte:head>

<h1>Sign up</h1>

<form method="POST" use:enhance>
	<AuthForm email={form?.email} error={form?.error} submit="Sign up" autocomplete="new-password" />
</form>

<p>Already have an account? <a href="/sign-in">Sign in</a></p>
