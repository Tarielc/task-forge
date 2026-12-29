import { TASKS } from "@/features/data/data"
import { Task } from "../task"
import CenteredComponent from "@/components/ui/CenteredComponent"

export default function TaskCardView({
    task
}: {
    task: Task
}) {
    if(!task) {
        return <CenteredComponent><div>Invalid Task ID.</div></CenteredComponent>
    }

    return (
        <article className="w-full p-4 bg-(--task-bg) shadow-xs rounded-lg">
            <h2 className="font-semibold text-md">{task.title}</h2>
            <div className="flex gap-2 text-sm">
                <span>{task.status}</span>
                <span>{task.priority}</span>
                <span>{task.dueDate ? task.dueDate.toDateString() : "None"}</span>
            </div>
            <p>{task.description}</p>
        </article>
    )
}