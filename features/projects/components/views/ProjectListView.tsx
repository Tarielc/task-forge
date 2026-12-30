import TaskRowView from "@/features/tasks/components/TaskRowView";
import { Task } from "@/features/tasks/task";
import { ViewProps } from "../../view";

export default function ProjectListView({
    tasks,
    className
}:  ViewProps) {
    return (
        <div className={className}>
            <table className="w-full">
                <thead>
                    <tr>
                        <th scope="col">Title</th>
                        <th scope="col">Status</th>
                        <th scope="col">Priority</th>
                        <th scope="col">Due Date</th>
                        <th scope="col">Assignees</th>
                        <th scope="col">Last Update</th>
                        <th scope="col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map(task => (
                        <TaskRowView key={task.id} task={task} />
                    ))}
                </tbody>
            </table>
            
        </div>
    )
}