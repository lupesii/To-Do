import { useState } from "react";
import useLocalStorage from "use-local-storage";
import { delay } from "../helpers/utils";
import { TASKS_KEY, type Task, TaskState } from "../types/task";

export default function useTask() {
	const [tasks, setTasks] = useLocalStorage<Task[]>(TASKS_KEY, []);
	const [isUpdating, setIsUpdating] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);

	function prepareTask() {
		setTasks([
			...tasks,
			{
				id: Math.random().toString().substring(2, 9),
				title: "",
				status: TaskState.Creating,
			},
		]);
	}

	async function updateTask(id: string, payload: { title: Task["title"] }) {
		setIsUpdating(true);
		await delay(1000);
		setIsUpdating(false);

		setTasks(
			tasks.map((task) =>
				task.id === id
					? {
							...task,
							...payload,
							status: TaskState.Created,
						}
					: task,
			),
		);
	}

	async function deleteTask(id: string) {
		setIsDeleting(true);
		await delay(1000);
		setTasks(tasks.filter((task) => task.id !== id));
		setIsDeleting(false);
	}

	function updateTaskStatus(id: string, completed: boolean) {
		setTasks(
			tasks.map((task) =>
				task.id === id ? { ...task, completed: completed } : task,
			),
		);
	}

	return {
		prepareTask,
		updateTask,
		deleteTask,
		updateTaskStatus,
		isDeleting,
		isUpdating,
	};
}
