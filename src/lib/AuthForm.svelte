<script lang="ts">
	type Props = {
		email?: string;
		error?: string;
		submit: string;
		autocomplete: 'current-password' | 'new-password';
	};

	let { email, error, submit, autocomplete }: Props = $props();
</script>

<!-- The fields shared by the sign-in and sign-up forms. -->
<label>
	Email
	<input name="email" type="email" value={email ?? ''} autocomplete="email" required />
</label>
<label>
	Password
	<input name="password" type="password" minlength="8" {autocomplete} required />
</label>

{#if error}<p class="error">{error}</p>{/if}

<button>{submit}</button>

<style>
	label {
		display: grid;
		gap: 0.25rem;
		margin-bottom: 1rem;
	}
</style>
