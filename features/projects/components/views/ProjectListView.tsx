import TaskRowView from "@/features/tasks/components/TaskRowView";
import { Task } from "@/features/tasks/task";

export default function ProjectListView({
    tasks,
}: {
    tasks: Task[],
}) {
    return (
        <div>
            <h1>This is a List view:</h1>
            {tasks.map(task => (
                <TaskRowView key={task.id} task={task} />
            ))}
        </div>
    )
}