import { TASKS } from "@/features/data/data"
import { Task } from "../task"
import CenteredComponent from "@/components/ui/CenteredComponent"

export default function TaskRowView({
    task
}: {
    task: Task
}) {
    if(!task) {
        return <CenteredComponent><div>Invalid Task ID.</div></CenteredComponent>
    }

    return (
        <tr>
            <td>{task.title}</td>
            <td>{task.status}</td>
            <td>{task.priority}</td>
            <td>{task.dueDate ? task.dueDate.toString() : "None" }</td>
            <td>{task.assignees ? task.assignees.map(assignee => (<span>{assignee.id}</span>)) : "No Assignees" }</td>
            <td>{task.updatedAt.toString()}</td>
        </tr>
    )
}