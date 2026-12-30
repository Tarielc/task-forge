import { PROJECT_ROLES, PROJECT_STATUSES, type ProjectStatus } from "@/features/projects/project";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/features/tasks/task";
import { WORKSPACE_ROLES } from "@/features/workspace/workspace";
import { pgTable, text, timestamp, primaryKey, pgEnum } from "drizzle-orm/pg-core";

/// -------------- object tables --------------
export const users = pgTable("users", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID())
})

export const workspaces = pgTable("workspaces", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: text("name").notNull(),
    ownerId: text("owner_id").notNull().references(() => users.id),
    description: text("description").notNull(),
})


export const projectStatus = pgEnum("project_status", PROJECT_STATUSES)

export const projects = pgTable("projects", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: text("name").notNull(),
    description: text("description").notNull(),
    status: projectStatus("status").notNull().default("Planned"),
    workspaceId: text("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
    leadId: text("lead_id").notNull().references(() => users.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    dueDate: timestamp("due_date", { withTimezone: true }),
})


export const taskPriority = pgEnum("task_priority", TASK_PRIORITIES)
export const taskStatus = pgEnum("task_statuses", TASK_STATUSES)

export const tasks = pgTable("tasks", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    title: text("title").notNull(),
    description: text("description").notNull(),
    projectId: text("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
    status: taskStatus("status").notNull().default("To-Do"),
    priority: taskPriority("priority").notNull().default("Medium"),
    createdBy: text("created_by").notNull().references(() => users.id),
    dueDate: timestamp("due_date", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date())
})

/// -------------- relationtables --------------
export const userTask = pgTable("user_task", {
    userId: text("user_id").notNull().references(() => users.id),
    taskId: text("task_id").notNull().references(() => tasks.id, { onDelete: "cascade" })
}, (t) => [primaryKey({ columns: [t.userId, t.taskId]})])


export const projectRole = pgEnum("project_role", PROJECT_ROLES)

export const userProject = pgTable("user_project", {
    userId: text("user_id").notNull().references(() => users.id),
    projectId: text("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
    role: projectRole("role").notNull().default("member")
}, (t) => [primaryKey({ columns: [t.userId, t.projectId]})])


export const workspaceRole = pgEnum("workspace_role", WORKSPACE_ROLES)

export const userWorkspace = pgTable("user_workspace", {
    userId: text("user_id").notNull().references(() => users.id),
    workspaceId: text("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
    role: workspaceRole("role").notNull().default("member")
}, (t) => [primaryKey({ columns: [t.userId, t.workspaceId]})])
