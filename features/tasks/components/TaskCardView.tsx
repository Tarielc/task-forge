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
        <div className="p-4 border w-40 bg-(--foreground-muted)">
            <h1>Task Card</h1>
        </div>
    )
}