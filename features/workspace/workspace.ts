import { workspaces } from "@/db/schema";
import { UserId } from "../authentication/user";

export const WORKSPACE_ROLES = [
    'admin',
    'member'
] as const
export type WorkspaceRole = typeof WORKSPACE_ROLES[number]

export type Workspace = typeof workspaces.$inferSelect
export type NewWorkspace = typeof workspaces.$inferInsert

export type WorkspacePageProps = {
    params: Promise<{
        workspaceId: string
    }>
}