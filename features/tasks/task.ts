import { tasks } from "@/db/schema"
import { UserId } from "../authentication/user"

export const TASK_STATUSES = [
    'To-Do',
    'In Progress',
    'Done'
] as const
export type TaskStatus =  typeof TASK_STATUSES[number]

export const TASK_PRIORITIES = [
    'Low',
    'Medium',
    'High',
    'Highest'
] as const
export type TaskPriority = typeof TASK_PRIORITIES[number]

export type Task = typeof tasks.$inferSelect & { assignees: UserId[] }
export type NewTask = typeof tasks.$inferInsert & { assignees: UserId[] }