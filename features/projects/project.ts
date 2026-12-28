import { UserId } from "../authentication/user"
import { Task } from "../tasks/task"

type ProjectStatus = 'Planned' | 'Active' | 'Completed' | 'Archived'

export type Project = {
    id: string,
    name: string,
    description: string,
    status: ProjectStatus,
    workspaceId: string,
    createdAt: Date,
    dueDate: Date | null,
    projectLead: UserId,
    projectMembers: UserId[],
    taskIds: string[],
    activityHistory: string,
}