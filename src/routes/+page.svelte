<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Tasks</title>
</svelte:head>

<header>
	<h1>Tasks</h1>
	<form method="POST" action="?/signOut" use:enhance>
		<span>{data.email}</span>
		<button class="link">Sign out</button>
	</form>
</header>

<form class="row" method="POST" action="?/create" use:enhance>
	<input name="title" placeholder="What needs doing?" aria-label="Task title" maxlength="200" required />
	<button>Add</button>
</form>

{#if form?.error}<p class="error">{form.error}</p>{/if}

<ul>
	{#each data.tasks as task (task.id)}
		<li>
			<form method="POST" action="?/toggle" use:enhance>
				<input type="hidden" name="id" value={task.id} />
				<input type="hidden" name="completed" value={String(!task.completed)} />
				<button class="check" aria-label={task.completed ? 'Mark not complete' : 'Mark complete'}>
					{task.completed ? '☑' : '☐'}
				</button>
			</form>
			<span class:done={task.completed}>{task.title}</span>
			<form method="POST" action="?/delete" use:enhance>
				<input type="hidden" name="id" value={task.id} />
				<button class="link">Delete</button>
			</form>
		</li>
	{:else}
		<li class="empty">No tasks yet.</li>
	{/each}
</ul>

<style>
	header,
	header form,
	.row,
	li {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	header {
		justify-content: space-between;
	}

	.row input {
		flex: 1;
	}

	ul {
		list-style: none;
		padding: 0;
	}

	li {
		padding: 0.5rem 0;
		border-bottom: 1px solid #e5e5e5;
	}

	li span {
		flex: 1;
	}

	.done {
		color: #888;
		text-decoration: line-through;
	}

	.check {
		padding: 0;
		border: none;
		background: none;
		color: inherit;
		font-size: 1.25rem;
	}

	.empty {
		color: #888;
	}
</style>
