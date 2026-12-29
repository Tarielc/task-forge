import { Columns3, LucideIcon, Table } from "lucide-react"
import { Task } from "../tasks/task"
import ProjectBoardView from "./components/views/ProjectBoardView"
import ProjectTableView from "./components/views/ProjectListView"

export type ViewProps = {
    tasks: Task[]
    className?: string
}

export type View = {
    name: string,
    icon: LucideIcon,
    projectComponent: React.ComponentType<ViewProps>
}

export const VIEWS = {
    board: {
        name: "Board",
        icon: Columns3,
        projectComponent: ProjectBoardView
    },
    list: {
        name: "List",
        icon: Table,
        projectComponent: ProjectTableView
    }
} satisfies Record<string, View>

export type ViewType = keyof typeof VIEWS

export const DEFAULT_VIEW: ViewType = "board"

export function parseView(value: string | null): ViewType {
    return value !==null && Object.hasOwn(VIEWS, value)
        ? (value as ViewType)
        : DEFAULT_VIEW
}