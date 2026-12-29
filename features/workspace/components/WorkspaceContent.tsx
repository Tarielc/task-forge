import { fetchProjects } from "@/features/data/fetchData";
import { Workspace } from "../workspace";
import CenteredComponent from "@/components/ui/CenteredComponent";
import { Project } from "@/features/projects/project";
import Link from "next/link";

export default async function({
    workspace
}: {
    workspace: Workspace
}) {

    const projects = await fetchProjects(workspace)

    if (!projects) {
        return (
            <CenteredComponent>
                <p>Can't load projects.</p>
            </CenteredComponent>
        )
    }

    return (
        <div>
            {projects.map((project: Project) =>(
                <Link href={`/workspace/${workspace.id}/${project.id}`}>
                    {project.name}
                </Link>
            ))}
        </div>
    )
}