import { getWorkspace } from "@/features/data/fetchData";
import { WorkspacePageProps } from "./workspace";
import CenteredComponent from "@/components/ui/CenteredComponent";
import WorkspaceContent from "./components/WorkspaceContent";

export default async function WorkspacePage({params}:WorkspacePageProps) {
    const { workspaceId } = await params

    const workspace = await getWorkspace(workspaceId)

    if(!workspace){
        return <CenteredComponent>
            <p>Trouble fetching the workspace</p>
        </CenteredComponent>
    }

    return (
        <WorkspaceContent workspace={workspace} />
    )
}