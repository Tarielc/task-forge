import Logo from "@/components/others/Logo";
import Button from "@/components/ui/Button";
import CenteredComponent from "@/components/ui/CenteredComponent";
import { Link } from "lucide-react";

export default function Workspace() {
    return (
        <CenteredComponent>
            <p className="text-4xl">Welcome to your workspace!</p>
            <p className="text-md">Start by navigating in sidebar</p>
        </CenteredComponent>
    )
}