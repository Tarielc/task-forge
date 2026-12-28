import { UserId } from "../authentication/user"

type TaskStatus = 'To-Do' | 'In Progress' | 'Done'
type TaskPriority = 'Low' | 'Medium' | 'High' | 'Highest'

export type Task = {
    id: string,
    title: string,
    description: string,
    status: TaskStatus,
    priority: TaskPriority,
    createdBy: UserId,
    asignees: UserId[],
    dueDate: Date,
    labels: string,
    createdAt: Date,
    updatedAt: Date,
}