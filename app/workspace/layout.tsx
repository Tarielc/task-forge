import Sidebar from "@/components/ui/Sidebar"

export default function WorkspaceLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div className="flex h-screen">
            <Sidebar/>

            <main className="w-full h-full flex-1 bg-(--background)">
                {children}
            </main>
        </div>
    )
}