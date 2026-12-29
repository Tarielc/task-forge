import CenteredComponent from "@/components/ui/CenteredComponent"
import { PROJECTS } from "@/features/data/data"
import ProjectPage from "@/features/projects/components/ProjectPage"
import { Project } from "@/features/projects/project"
import { Suspense } from "react"

type Props = {
    params: Promise<{
        projectId: string
    }>
}

export default function Page({params}: Props) {
    return(
        <Suspense fallback={<CenteredComponent><p>Loading Project...</p></CenteredComponent>}>
            <ProjectContent params={params} />
        </Suspense>
    )
}

async function ProjectContent({params}:Props){
    const { projectId } = await params

    const project = PROJECTS.find(
        (project) => project.id === projectId
    )

    if(!project) {
        return <CenteredComponent><div>Project Not Found</div></CenteredComponent>
    }

    return (
        <ProjectPage project={project}/>
    )
}