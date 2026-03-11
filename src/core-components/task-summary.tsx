import Badge from "../components/badge";
import Text from "../components/text";
import useTasks from "../hooks/useTasks";

export default function TaskSummary() {
	const { createdTasksCount, concludedTasksCount, isLoading } = useTasks();

	return (
		<>
			<div className="flex items-center gap-2">
				<Text color="muted">Tarefas Criadas</Text>
				<Badge variant={"secondary"} loading={isLoading}>
					{createdTasksCount}
				</Badge>
			</div>

			<div className="flex items-center gap-2">
				<Text color="muted">Concluídas</Text>
				<Badge loading={isLoading}>
					{concludedTasksCount} de {createdTasksCount}
				</Badge>
			</div>
		</>
	);
}
