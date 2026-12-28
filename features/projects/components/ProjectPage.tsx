import TaskComponent from "@/features/tasks/components/TaskComponent"
import { Project } from "../project"

export default function ProjectPage({
    proj
}: {
    proj: Project
}){


    return (
        <div>
            <h1 className="text-2xl">{proj.name}</h1>
            <p>{proj.description}</p>
            {proj.taskIds.map((tId => (
                <TaskComponent key={tId} taskId={tId} />
            )))}
        </div>
    )
}