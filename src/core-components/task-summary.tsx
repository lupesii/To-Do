import Badge from "../components/badge";
import Text from "../components/text";
import useTasks from "../hooks/useTasks";

export default function TaskSummary() {
	const { createdTasksCount, concludedTasksCount } = useTasks();

	return (
		<>
			<div className="flex items-center gap-2">
				<Text color="muted">Tarefas Criadas</Text>
				<Badge variant={"secondary"}>{createdTasksCount}</Badge>
			</div>

			<div className="flex items-center gap-2">
				<Text color="muted">Concluídas</Text>
				<Badge>
					{concludedTasksCount} de {createdTasksCount}
				</Badge>
			</div>
		</>
	);
}
