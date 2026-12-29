import CenteredComponent from "@/components/ui/CenteredComponent";
import { WorkspacePageProps } from "@/features/workspace/workspace";
import WorkspacePage from "@/features/workspace/WorkspacePage";
import { Suspense } from "react";

export default function Page({params}:WorkspacePageProps) {
    return (
        <Suspense fallback={<CenteredComponent><p>Loading workspace...</p></CenteredComponent>}>
            <WorkspacePage params={params} />
        </Suspense>
    )
}