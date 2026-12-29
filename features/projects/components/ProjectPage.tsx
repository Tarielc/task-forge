import { Project } from "../project"
import { Task } from "@/features/tasks/task"
import { TASKS } from "@/features/data/data"
import ProjectViewSelector from "./ProjectViewSelector"

export default function ProjectPage({
    project
}: {
    project: Project
}){

    const tasks = project.taskIds
        .map(id => TASKS.find(task => task.id === id))
        .filter(((task): task is Task => task !== undefined))


    return (
        <div className="flex flex-col min-h-screen bg-(--background) px-10 pt-6 pb-4">
            <h1 className="text-3xl font-bold mb-6">{project.name}</h1>

            <ProjectViewSelector tasks={tasks} className="flex-1"/>
        </div>
    )
}