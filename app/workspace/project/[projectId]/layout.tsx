import Logo from "@/components/others/Logo"

export default function WorkspaceLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <>
            <div>
                <ul className="flex gap-4">
                    <li>Board</li>
                    <li>List</li>
                    <li>Timeline</li>
                </ul>
            </div>
            <div>
                {children}
            </div>
        </>
    )
}