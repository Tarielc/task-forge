import TaskForm from "@/features/tasks/components/TaskForm"
import { Project } from "../project"
import ProjectViewSelector from "./ProjectViewSelector"
import { fetchTasks } from "@/features/data/fetchData"
import { createTask } from "@/features/tasks/actions"

export default async function ProjectContent({
    project
}: {
    project: Project
}){

    const tasks = await fetchTasks(project)

    return (
        <div className="flex flex-col min-h-screen bg-(--background) px-10 pt-6 pb-4">
            <h1 className="text-3xl font-bold mb-6">{project.name}</h1>
            <TaskForm action={createTask.bind(null, project.id)} variant={"insert"}/>
            
            <ProjectViewSelector tasks={tasks} className="flex-1"/>
        </div>
    )
}