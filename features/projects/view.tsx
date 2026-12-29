import TaskCardView from "../tasks/components/TaskCardView"
import TaskListView from "../tasks/components/TaskRowView"
import { Task } from "../tasks/task"
import ProjectBoardView from "./components/views/ProjectBoardView"
import ProjectTableView from "./components/views/ProjectListView"

export type View = {
    name: string,
    projectComponent: React.ComponentType<{tasks: Task[]}>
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