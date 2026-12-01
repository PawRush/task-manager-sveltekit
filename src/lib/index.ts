/** A task as returned by the `/api/tasks` JSON API. */
export type Task = {
	id: string;
	title: string;
	completed: boolean;
	createdAt: string;
};
