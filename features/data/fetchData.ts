import { Project } from "../projects/project";
import { View, VIEWS } from "../projects/view";
import { Task } from "../tasks/task";
import { PROJECTS, TASKS } from "./data";

export async function getProject(projectId: string): Promise<Project | undefined> {
    return PROJECTS.find(project => project.id === projectId)
}

export async function getTask(taskId: string): Promise<Task | undefined> {
    return TASKS.find(task => task.id === taskId)
}

export async function fetchTasks(project: Project): Promise<Task[]> {
    return project.taskIds
        .map(id => TASKS.find(task => task.id === id))
        .filter(((task): task is Task => task !== undefined))
}