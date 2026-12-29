"use client"

import { Task } from "@/features/tasks/task"
import { VIEWS, ViewType } from "../view"
import { useState } from "react"
import CenteredComponent from "@/components/ui/CenteredComponent"

export default function ProjectViewSelector({
    tasks,
}: {
    tasks: Task[],
}) {

    const [view, setView] = useState<ViewType>("board")

    const CurrentProjectView = VIEWS[view].projectComponent

    return (
        <div>
            <div className="flex gap-4 ">
                {Object.entries(VIEWS).map(([key, value]) => (
                    <button
                        key={key}
                        onClick={() => setView(key as ViewType)}
                        aria-pressed={view === key}
                    >
                        {value.name}
                    </button>
                ))}
            </div>

            <CurrentProjectView
                tasks={tasks}
            />
        </div>
    )
}