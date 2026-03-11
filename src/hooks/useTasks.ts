import { useEffect, useState } from "react";
import useLocalStorage from "use-local-storage";
import { delay } from "../helpers/utils";
import { TASKS_KEY, type Task, TaskState } from "../types/task";

export default function useTasks() {
	const [tasksData] = useLocalStorage<Task[]>(TASKS_KEY, []);
	const [tasks, setTasks] = useState<Task[]>([]);
	const [isLoading, setIsLoading] = useState(true);

	async function fetchTasks() {
		if (isLoading) {
			await delay(2000);
			setIsLoading(false);
		}

		setTasks(tasksData);
	}

	useEffect(() => {
		fetchTasks();
	}, [tasksData]);

	return {
		tasks,
		createdTasksCount: tasks.filter((task) => task.status === TaskState.Created)
			.length,
		concludedTasksCount: tasks.filter((task) => task.completed).length,
		isLoading,
	};
}
