import { PROJECTS } from "@/features/data/data"
import ProjectPage from "@/features/projects/components/ProjectPage"
import { Project } from "@/features/projects/project"

type Props = {
    params: Promise<{
        projectId: string
    }>
}

export default async function Page({params}: Props) {
    const { projectId } = await params

    const project = PROJECTS.find(
        (project) => project.id === projectId
    )

    if(!project) {
        return <div>Project Not Found</div>
    }

    return (
        <ProjectPage proj={project as Project}/>
    )
}