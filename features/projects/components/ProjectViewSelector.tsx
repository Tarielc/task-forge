"use client"

import { Task } from "@/features/tasks/task"
import { parseView, VIEWS, ViewType } from "../view"
import { useSearchParams } from "next/navigation"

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
                    >
                        {value.name}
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