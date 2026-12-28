

export default function Button({
    children
}: Readonly<{
    children: React.ReactNode
}>) {

    return(
        <button className="
            inline-flex items-center justify-center
            text-base text-(--foreground)
            px-2 py-1
            bg-(--task-bg)
            border border-(--border)
            rounded-md
            cursor-pointer
            transition-colors
            hover:bg-(--task-hover)
            hover:border-(--accent-color)
            hover:text-(--accent-color)
            focus-visible:outline-2
            focus-visible:outline-(--accent-color)
            ">
            {children}
        </button>
    )
}