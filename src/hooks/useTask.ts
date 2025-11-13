import useLocalStorage from "use-local-storage";
import { TASKS_KEY, type Task, TaskState } from "../types/task";

export default function useTask() {
	const [tasks, setTasks] = useLocalStorage<Task[]>(TASKS_KEY, []);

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

	function updateTask(id: string, payload: { title: Task["title"] }) {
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

	function deleteTask(id: string) {
		setTasks(tasks.filter((task) => task.id !== id));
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
	};
}
