export default function CenteredComponent({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div className="w-full h-full flex justify-center items-center text-center">
            <div>
                {children}
            </div>
        </div>
    )
}