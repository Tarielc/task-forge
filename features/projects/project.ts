import { UserId } from "../authentication/user"
import { Task } from "../tasks/task"

type ProjectStatus = 'Planned' | 'Active' | 'Completed' | 'Archived'

export type Project = {
    id: string,
    name: string,
    description: string,
    status: ProjectStatus,
    createdAt: Date,
    dueDate: Date,
    projectLead: UserId,
    projectMembers: UserId[],
    tasks: Task[],
    activityHistory: string,
}