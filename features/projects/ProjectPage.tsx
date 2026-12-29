import CenteredComponent from "@/components/ui/CenteredComponent"
import ProjectContent from "./components/ProjectContent"
import { ProjectPageProps } from "./project"
import { getProject } from "../data/fetchData"

export default async function ProjectPage({params}:ProjectPageProps){
    const { projectId } = await params

    const project = await getProject(projectId)

    if(!project) {
        return <CenteredComponent><div>Project Not Found</div></CenteredComponent>
    }

    return (
        <ProjectContent project={project}/>
    )
}