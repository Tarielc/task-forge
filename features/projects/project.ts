import { projects } from "@/db/schema"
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

export type Project = typeof projects.$inferSelect
export type NewProject = typeof projects.$inferInsert

export type ProjectPageProps = {
    params: Promise<{
        projectId: string
    }>
}