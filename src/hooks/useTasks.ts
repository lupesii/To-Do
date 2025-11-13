import useLocalStorage from "use-local-storage";
import { TASKS_KEY, type Task, TaskState } from "../types/task";

export default function useTasks() {
	const [tasks] = useLocalStorage<Task[]>(TASKS_KEY, []);

	return {
		tasks,
		createdTasksCount: tasks.filter((task) => task.status === TaskState.Created)
			.length,
		concludedTasksCount: tasks.filter((task) => task.completed).length,
	};
}
