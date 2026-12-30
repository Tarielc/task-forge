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

export type Task = {
    id: string,
    title: string,
    description: string,
    projectId: string,
    status: TaskStatus,
    priority: TaskPriority,
    createdBy: UserId,
    assignees: UserId[],
    dueDate: Date | null,
    createdAt: Date,
    updatedAt: Date,
}