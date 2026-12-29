import { UserId } from "../authentication/user";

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