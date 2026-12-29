import Sidebar from "@/components/ui/sidebar/Sidebar"
import WorkspaceSideBar from "@/components/ui/sidebar/WorkspaceSideBar"
import { Suspense } from "react"

export default function WorkspaceLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode,
    params: Promise<{workspaceId: string}>
}>) {
    return (
        <div className="flex h-screen">
            <Suspense fallback={<aside className="w-64 shrink-0 bg-(--task-bg)" />}>
                <WorkspaceSideBar params={params} />
            </Suspense>

            <main className="w-full h-full flex-1 bg-(--background)">
                {children}
            </main>
        </div>
    )
}