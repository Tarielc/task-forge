import { Task } from "../tasks/task"
import ProjectBoardView from "./components/views/ProjectBoardView"
import ProjectTableView from "./components/views/ProjectListView"

export type ViewProps = {
    tasks: Task[]
    className?: string
}

export type View = {
    name: string,
    projectComponent: React.ComponentType<ViewProps>
}

export const VIEWS = {
    board: {
        name: "Board",
        projectComponent: ProjectBoardView
    },
    list: {
        name: "List",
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