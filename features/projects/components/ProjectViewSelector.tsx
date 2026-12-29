"use client"

import { Task } from "@/features/tasks/task"
import { parseView, VIEWS, ViewType } from "../view"
import { useSearchParams } from "next/navigation"
import { ListIcon } from "lucide-react"

export default function ProjectViewSelector({
    tasks,
    className
}: {
    tasks: Task[],
    className?: string
}) {

    const searchParams = useSearchParams()
    const view = parseView(searchParams.get("view"))

    const CurrentProjectView = VIEWS[view].projectComponent

    function selectView(next: ViewType) {
        const params = new URLSearchParams(window.location.search)
        params.set("view", next)
        window.history.pushState(null, "", `?${params.toString()}`)
    }

    return (
        <div className={`${className} flex flex-col`}>
            <div className="flex gap-4">
                {Object.entries(VIEWS).map(([key, value]) => (
                    <button
                        key={key}
                        onClick={() => selectView(key as ViewType)}
                        aria-pressed={view === key}
                        className={`flex gap-1 justify-center items-center px-2 py-1 mb-6 rounded-md ${view === key ? "bg-(--background-accent)" : ""}`}
                    >
                        <value.icon size={16} strokeWidth={1} />
                        <span className="text-sm">{value.name}</span>
                    </button>
                ))}
            </div>

            <CurrentProjectView
                tasks={tasks}
                className="w-full flex-1"
            />
        </div>
    )
}