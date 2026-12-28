import { PROJECTS } from "@/features/data/data";
import Link from "next/link";


export default function Project() {
    return (
        <ul>
            {PROJECTS.map((project) => (
                <li>
                    <Link
                        key={project.id}
                        href={`/workspace/project/${project.id}`}
                    >
                        {project.name}
                    </Link>
                </li>
            ))}
        </ul>
    )
}