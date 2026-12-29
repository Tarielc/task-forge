import TaskCardView from "@/features/tasks/components/TaskCardView";
import { Task } from "@/features/tasks/task";

export default function ProjectBoardView({
    tasks
}: {
    tasks: Task[],
}) {
    
    return (
        <div>
            <h1>This is a Board view:</h1>
            {tasks.map(task => (
                <TaskCardView key={task.id} task={task} />
            ))}
        </div>
    )
}