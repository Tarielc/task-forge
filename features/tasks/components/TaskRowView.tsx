"use client"
import { startTransition, useState } from "react"
import { Task } from "../task"
import CenteredComponent from "@/components/ui/CenteredComponent"
import { editTask } from "../actions"
import TaskForm from "./TaskForm"
import DeleteButton from "../../../components/ui/buttons/DeleteButton"
import EditButton from "../../../components/ui/buttons/EditButton"

export default function TaskRowView({
    task
}: {
    task: Task
}) {
    const [isEditing, setIsEditing] = useState(false)

    async function saveTask(formData: FormData){
        await editTask(task.id, formData)
        startTransition(() => setIsEditing(false))
    }

    if(isEditing) {
        return (
            <tr>
                <td colSpan={7}><TaskForm action={saveTask} variant={"row"} task={task}  onCancel={() => setIsEditing(false)} /></td>
            </tr>
        )
    }
    

    return (
        <tr>
            <td>{task.title}</td>
            <td>{task.status}</td>
            <td>{task.priority}</td>
            <td>{task.dueDate ? task.dueDate.toString() : "None" }</td>
            <td>{task.assignees ? task.assignees.map(assignee => (<span>{assignee.id}</span>)) : "No Assignees" }</td>
            <td>{task.updatedAt.toString()}</td>
            <td className="flex gap-2 justify-center items-center">
                <EditButton onEdit={() => setIsEditing(true)} />
                <DeleteButton task={task} />
            </td>
        </tr>
    )
}