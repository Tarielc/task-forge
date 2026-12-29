import { Project } from "../projects/project";
import { View, VIEWS } from "../projects/view";
import { Task } from "../tasks/task";
import { Workspace } from "../workspace/workspace";
import { PROJECTS, TASKS, WORKSPACES } from "./data";

// ---------- Singles ----------
export async function getWorkspace(workspaceId: string): Promise<Workspace | undefined> {
    return WORKSPACES.find(workspace => workspace.id === workspaceId)
}

export async function getProject(projectId: string): Promise<Project | undefined> {
    return PROJECTS.find(project => project.id === projectId)
}

export async function getTask(taskId: string): Promise<Task | undefined> {
    return TASKS.find(task => task.id === taskId)
}

// ---------- Arrays ----------
export async function fetchWorkspaces(): Promise<Workspace[] | undefined> {
    return WORKSPACES
}

export async function fetchProjects(workspace: Workspace): Promise<Project[] | undefined> {
    return workspace.projectIds
        .map(id => PROJECTS.find(project => project.id === id))
        .filter(((project): project is Project => project !== undefined))
}

export async function fetchTasks(project: Project): Promise<Task[]> {
    return project.taskIds
        .map(id => TASKS.find(task => task.id === id))
        .filter(((task): task is Task => task !== undefined))
}