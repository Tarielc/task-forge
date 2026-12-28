import { TASKS } from "@/features/data/data"

export default function TaskComponent({
    taskId
}: {
    taskId: string
}) {
    const task = TASKS.find(
        (task) => task.id === taskId
    )

    if(!task) {
        return <div>Invalid Task ID.</div>
    }

    return (
        <div className="p-4">
            <h2 className="text-xl">{task.title}</h2>
            <p>{task.description}</p>
            <p>{task.priority}</p>
            <p>{task.createdAt.toString()}</p>
        </div>
    )
}