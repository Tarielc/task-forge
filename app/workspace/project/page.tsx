import { PROJECTS } from "@/features/data/data";
import Link from "next/link";


export default function Project() {
    return (
        <ul>
            {PROJECTS.map((project) => (
                <li key={project.id}>
                    <Link
                        href={`/workspace/project/${project.id}`}
                    >
                        {project.name}
                    </Link>
                </li>
            ))}
        </ul>
    )
}