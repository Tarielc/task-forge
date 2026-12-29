import { fetchProjects, getWorkspace } from "@/features/data/fetchData"
import Sidebar from "./Sidebar"

export default async function WorkspaceSideBar({
    params
}: {
    params: Promise<{workspaceId: string}>
}) {
    const { workspaceId } = await params
    const workspace = await getWorkspace(workspaceId)

    const projects = workspace ? (await fetchProjects(workspace)) ?? [] : []

    return (
        <Sidebar
            workspaceId={workspaceId}
            projects={projects.map(({id, name}) => ({id, name}))}
            />
    )
}