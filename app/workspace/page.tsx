import CenteredComponent from "@/components/ui/CenteredComponent";
import { fetchWorkspaces } from "@/features/data/fetchData";
import { Workspace } from "@/features/workspace/workspace";
import Link from "next/link";
import { Suspense } from "react";

export default function Page() {
    return (
           <Suspense fallback={<CenteredComponent><p>Loading workspaces...</p></CenteredComponent>}>
            <WorkspacePage />
           </Suspense>
    )
}

async function WorkspacePage(){
    const userWorkspaces = await fetchWorkspaces()

    if (!userWorkspaces){
        return (
            <CenteredComponent>
                <p>Proclem while fetching worspaces</p>
            </CenteredComponent>
        )
    }

    return (
        <div>
            {userWorkspaces.map((workspace:Workspace) => (
                <Link href={`/workspace/${workspace.id}`}>
                    {workspace.name}
                </Link>
            ))}
        </div>
    )
}