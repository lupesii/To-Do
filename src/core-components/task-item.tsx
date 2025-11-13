import { cx } from "cva";
import {
	type ChangeEvent,
	type FormEvent,
	useEffect,
	useRef,
	useState,
} from "react";
import CheckIcon from "../assets/icons/check.svg?react";
import PencilIcon from "../assets/icons/pencil.svg?react";
import TrashIcon from "../assets/icons/trash.svg?react";
import XIcon from "../assets/icons/x.svg?react";
import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import InputCheckbox from "../components/input-checkbox";
import InputText from "../components/input-text";
import Text from "../components/text";
import useTask from "../hooks/useTask";
import { type Task, TaskState } from "../types/task";

interface TaskItemProps {
	task: Task;
}

export default function TaskItem({ task }: TaskItemProps) {
	const { updateTask, deleteTask, updateTaskStatus } = useTask();
	const [taskTitle, setTaskTitle] = useState(task.title || "");
	const [isEditing, setIsEditing] = useState(
		task?.status === TaskState.Creating,
	);
	const titleInput = useRef<HTMLInputElement>(null);

	function handleEditTask() {
		setIsEditing(true);
	}

	function handleExitEditTask() {
		if (task.status === TaskState.Creating) {
			deleteTask(task.id);
		}
		setIsEditing(false);
	}

	function handleChangeTaskTitle(e: ChangeEvent<HTMLInputElement>) {
		setTaskTitle(e.target.value);
	}

	function handleSubmitTask(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		updateTask(task.id, { title: taskTitle });
		setIsEditing(false);
	}

	function handleDeleteTask() {
		deleteTask(task.id);
	}

	function handleChangeTaskStatus(e: ChangeEvent<HTMLInputElement>) {
		const checked = e.target.checked;
		updateTaskStatus(task.id, checked);
	}

	useEffect(() => {
		if (isEditing && titleInput.current) {
			titleInput.current.value = task.title;
		}
	}, [isEditing, task.title]);

	return (
		<Card size="md">
			{!isEditing ? (
				<div className="flex items-center gap-4">
					<InputCheckbox
						checked={task?.completed}
						onChange={handleChangeTaskStatus}
					/>
					<Text className={cx("flex-1", { "line-through": task?.completed })}>
						{task?.title}
					</Text>

					<div className="flex items-center gap-1">
						<ButtonIcon
							icon={TrashIcon}
							variant="tertiary"
							onClick={handleDeleteTask}
						/>
						<ButtonIcon
							icon={PencilIcon}
							variant="tertiary"
							onClick={handleEditTask}
						/>
					</div>
				</div>
			) : (
				<form onSubmit={handleSubmitTask} className="flex items-center gap-4">
					<InputText
						ref={titleInput}
						className="flex-1"
						onChange={handleChangeTaskTitle}
						required
						autoFocus
					/>
					<div className="flex items-center gap-1">
						<ButtonIcon
							type="button"
							icon={XIcon}
							variant="secondary"
							onClick={handleExitEditTask}
						/>
						<ButtonIcon type="submit" icon={CheckIcon} />
					</div>
				</form>
			)}
		</Card>
	);
}
