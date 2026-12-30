import { UserId } from "../authentication/user";

export const WORKSPACE_ROLES = [
    'admin',
    'member'
] as const
export type WorkspaceRole = typeof WORKSPACE_ROLES[number]

export type Workspace = {
    id: string,
    name: string,
    description: string,
    projectIds: string[],
    owner: UserId,
    members: UserId[],
}

export type WorkspacePageProps = {
    params: Promise<{
        workspaceId: string
    }>
}