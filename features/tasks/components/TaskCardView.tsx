"use client"

import { startTransition, useState } from "react"
import { Task } from "../task"
import { editTask } from "../actions"
import TaskForm from "./TaskForm"
import EditButton from "../../../components/ui/buttons/EditButton"
import DeleteButton from "../../../components/ui/buttons/DeleteButton"

export default function TaskCardView({
    task
}: {
    task: Task
}) {
    const [isEditing, setIsEditing] = useState(false)

    async function saveTask(formData: FormData){
        await editTask(task.id, formData)
        startTransition(() => setIsEditing(false))
    }

    return (
        <article className="w-full p-4 bg-(--task-bg) shadow-xs rounded-lg">
            {isEditing ? (
                    <TaskForm action={saveTask} variant={"card"} task={task} onCancel={() => setIsEditing(false)} />
                ) : (
                    <div>
                        <h2 className="font-semibold text-md">{task.title}</h2>
                        <div className="flex gap-2 text-sm">
                            <span>{task.status}</span>
                            <span>{task.priority}</span>
                            <span>{task.dueDate ? task.dueDate.toDateString() : "None"}</span>
                        </div>
                        <p>{task.description}</p>
                        <div className="flex gap-2 mt-2">
                            <EditButton onEdit={() => setIsEditing(true)} />
                            <DeleteButton task={task} />
                        </div>
                    </div>
                )
            }
        </article>
    )
}



