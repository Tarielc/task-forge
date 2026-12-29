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
        <div className="p-4 border">
            <h1>Task Row</h1>
        </div>
    )
}