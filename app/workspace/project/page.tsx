import CenteredComponent from "@/components/ui/CenteredComponent";
import { PROJECTS } from "@/features/data/data";
import Link from "next/link";


export default function Project() {
    return (
        <CenteredComponent>
            <p className="text-4xl">Pick a project!</p>
            <p className="text-md">Choose a specific project from sidebar</p>
        </CenteredComponent>
    )
}