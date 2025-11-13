import PlusIcon from "../assets/icons/plus.svg?react";
import Button from "../components/button";
import useTask from "../hooks/useTask";
import useTasks from "../hooks/useTasks";
import { TaskState } from "../types/task";
import TaskItem from "./task-item";

export default function TasksList() {
	const { tasks } = useTasks();
	const { prepareTask } = useTask();

	function handleNewTask() {
		prepareTask();
	}

	return (
		<>
			<section>
				<Button
					icon={PlusIcon}
					className="w-full"
					onClick={handleNewTask}
					disabled={tasks.some((task) => task.status === TaskState.Creating)}
				>
					Nova Tarefa
				</Button>
			</section>
			<section className="space-y-2">
				{tasks?.map((task) => (
					<TaskItem task={task} key={task.id} />
				))}
			</section>
		</>
	);
}
