import { db } from "@/db";
import { Project } from "../projects/project";
import { View, VIEWS } from "../projects/view";
import { Task } from "../tasks/task";
import { Workspace } from "../workspace/workspace";
import { projects, tasks, userTask, workspaces } from "@/db/schema";
import { eq, inArray } from "drizzle-orm";
import { connection } from "next/server";

// ---------- Singles ----------
export async function getWorkspace(workspaceId: string): Promise<Workspace | undefined> {
    const [workspace] = await db.select().from(workspaces).where(eq(workspaces.id, workspaceId))
    
    return workspace
}

export async function getProject(projectId: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, projectId))

    return project
}

export async function getTask(taskId: string): Promise<Task | undefined> {
    const [row] = await db.select().from(tasks).where(eq(tasks.id, taskId))
    if (!row) return undefined
    
    const links = await db.select().from(userTask).where(eq(
        userTask.taskId, row.id
    ))

    return {
        ...row,
        assignees: links.map(link => ({ id: link.userId }))
    }
}

// ---------- Arrays ----------
export async function fetchWorkspaces(): Promise<Workspace[] | undefined> {
    await connection()  // read on each request, not at build time

    return db.select().from(workspaces)
}

export async function fetchProjects(workspace: Workspace): Promise<Project[] | undefined> {
    return db.select().from(projects).where(eq(projects.workspaceId, workspace.id))
}

export async function fetchTasks(project: Project): Promise<Task[]> {
    const rows = await db.select().from(tasks).where(eq(tasks.projectId, project.id))
    const links = await db.select().from(userTask).where(
        inArray(userTask.taskId, rows.map(task => task.id))
    )

    return rows.map(task => ({
        ...task,
        assignees: links
            .filter(link => link.taskId === task.id)
            .map(link => ({id: link.userId}))
    }))
}