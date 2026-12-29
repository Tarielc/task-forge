import { UserId } from "../authentication/user"

export const TASK_STATUSES = [
    'To-Do',
    'In Progress',
    'Done'
] as const
export type TaskStatus =  typeof TASK_STATUSES[number]
type TaskPriority = 'Low' | 'Medium' | 'High' | 'Highest'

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