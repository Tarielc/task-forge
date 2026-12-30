"use client"

import { startTransition, useState } from "react"
import { Task } from "../task"
import CenteredComponent from "@/components/ui/CenteredComponent"
import { editTask } from "../actions"
import TaskForm from "./TaskForm"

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
                    <div>
                        <TaskForm action={saveTask} task={task} />
                        <button type="button" onClick={() => setIsEditing(false)}>cancel</button>
                    </div>
                ) : (
                    <div>
                        <h2 className="font-semibold text-md">{task.title}</h2>
                        <div className="flex gap-2 text-sm">
                            <span>{task.status}</span>
                            <span>{task.priority}</span>
                            <span>{task.dueDate ? task.dueDate.toDateString() : "None"}</span>
                        </div>
                        <p>{task.description}</p>
                        <button type="button" onClick={() => setIsEditing(true)}>Edit</button>
                    </div>
                )
            }
        </article>
    )
}



