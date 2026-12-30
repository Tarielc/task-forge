import { UserId } from "../authentication/user"


export const PROJECT_STATUSES = [
    'Planned',
    'Active',
    'Completed',
    'Archived'
] as const
export type ProjectStatus = typeof PROJECT_STATUSES[number]

export const PROJECT_ROLES = [
    'moderator',
    'member'
] as const
export type ProjectRole = typeof PROJECT_ROLES[number]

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