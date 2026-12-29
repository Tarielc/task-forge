import CenteredComponent from "@/components/ui/CenteredComponent"
import { ProjectPageProps } from "@/features/projects/project"
import ProjectPage from "@/features/projects/ProjectPage"
import { Suspense } from "react"

export default function Page({params}: ProjectPageProps) {
    return(
        <Suspense fallback={<CenteredComponent><p>Loading Project...</p></CenteredComponent>}>
            <ProjectPage params={params} />
        </Suspense>
    )
}