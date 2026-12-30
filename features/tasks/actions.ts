"use server"

import { db } from "@/db"
import { TASK_PRIORITIES, TASK_STATUSES } from "./task"
import { tasks } from "@/db/schema"
import { refresh } from "next/cache"
import { eq } from "drizzle-orm"

function readTaskForm(formData: FormData) {
    const title = String(formData.get("title") ?? "").trim()
    const description = String(formData.get("description") ?? "").trim()
    const status = TASK_STATUSES.find(status => status === formData.get("status"))
    const priority = TASK_PRIORITIES.find(priority => priority === formData.get("priority"))
    const dueDate = String(formData.get("dueDate") ?? "")

    if (!title) throw new Error("Title is required")
    if (!status || !priority) throw new Error("Invalid status or priority")

    return {
        title,
        description,
        status,
        priority,
        dueDate: dueDate ? new Date(dueDate) : null,
    }
}

export async function createTask(projectId: string, formData: FormData) {
    const task = {
        ...readTaskForm(formData),
        projectId,
        createdBy: "user1"
    }
    
    const [insertedTask] = await db
        .insert(tasks)
        .values(task)
        .returning()
    
    console.log(`[ Task Insertion ] user1 inserted a task: ${insertedTask.id}`)

    refresh()
}

export async function editTask(taskId: string, formData: FormData) {
    const task = readTaskForm(formData)

    const [updatedTask] = await db
        .update(tasks)
        .set(task)
        .where(eq(tasks.id, taskId))
        .returning()

    if (!updatedTask) throw new Error("Task not found")

    console.log(`[ Task Update ] user1 updated a task: ${updatedTask.id}`)

    refresh()
}

export async function deleteTask(taskId: string) {
    const [deletedTask] = await db
        .delete(tasks)
        .where(eq(tasks.id, taskId))
        .returning()

    if (deletedTask) {
        console.log(`[ Task Deletion ] user1 deleted a task: ${deletedTask.id}`)
    } else {
        console.log(`[ Task Deletion ] user1 failed to delete task: ${taskId}`)
    }

    refresh()
}
