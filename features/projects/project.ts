import { UserId } from "../authentication/user"

export type ProjectStatus = 'Planned' | 'Active' | 'Completed' | 'Archived'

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

export type ProjectPageProps = {
    params: Promise<{
        projectId: string
    }>
}