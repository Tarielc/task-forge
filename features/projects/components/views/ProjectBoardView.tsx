import TaskCardView from "@/features/tasks/components/TaskCardView";
import { ViewProps } from "../../view";
import { TASK_STATUSES } from "@/features/tasks/task";
import { stat } from "fs";

export default function ProjectBoardView({
    tasks,
    className
}: ViewProps) {
    
    return (
        <div className={`${className} flex flex-col`}>
            <h1>This is a Board view:</h1>
            <div className={`flex-1 grid grid-cols-${TASK_STATUSES.length} gap-4`}>
                {TASK_STATUSES.map((status) => (
                    <section key={status} className="flex flex-col">
                        <p className="font-semibold text-lg mt-4">{status}</p>

                        <ul className="flex-1 bg-(--background-accent) px-2 py-4 shadow-xs rounded-lg flex flex-col gap-4">
                            {tasks
                                .filter(task => task.status === status)
                                .map(task => (
                                    <li key={task.id}>
                                        <TaskCardView task={task} />
                                    </li>
                                ))}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    )
}