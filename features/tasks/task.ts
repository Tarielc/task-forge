import { UserId } from "../authentication/user"

type TaskStatus = 'To-Do' | 'In Progress' | 'Done'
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
    labels: string,
    createdAt: Date,
    updatedAt: Date,
}