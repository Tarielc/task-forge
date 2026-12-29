import { Project } from "../projects/project"
import { Task } from "../tasks/task"
import { Workspace } from "../workspace/workspace"

const fakeUser = {id: "user1"}
const fakeUsers = [{id: "user2"}, {id: "user3"}]

export const WORKSPACES: Workspace[] = [
    {
        id: "MMW",
        name: "My Main Workspace",
        description: "This is workspace, where all my projects go.",
        projectIds: ["TP", "CK"],
        owner: fakeUser,
        members: fakeUsers,
    }
]

export const PROJECTS: Project[] = [
    {
        id: "TP",
        name: "Turbo Pack",
        description: "This is supposed to fix Turbo Pack Bugs",
        status: 'Active',
        workspaceId: "MMW",
        createdAt: new Date(2026, 11, 29),
        dueDate: new Date(2026, 11, 31),
        projectLead: fakeUser,
        projectMembers: fakeUsers,
        taskIds: ["TPT-001", "TPT-002", "TPT-003"],
        activityHistory: "no logging yet",
    },
    {
        id: "CK",
        name: "Cookie Sales",
        description: "Manage and marketing for cookies company.",
        status: 'Planned',
        workspaceId: "MMW",
        createdAt: new Date(2026, 10, 1),
        dueDate: null,
        projectLead: fakeUser,
        projectMembers: fakeUsers,
        taskIds: [],
        activityHistory: "no logging yet",
    },
]

export const TASKS: Task[] = [
    {
        id: "TPT-001",
        title: "Sample Data",
        description: "Write fake data, for testing purposes.",
        projectId: "TP",
        status: 'Done',
        priority: 'High',
        createdBy: fakeUser,
        assignees: fakeUsers,
        dueDate: new Date(2026, 11, 30),
        createdAt: new Date(2026, 11, 29),
        updatedAt: new Date(2026, 11, 30),
    },
    {
        id: "TPT-002",
        title: "Dynamic Projects Page",
        description: "Make projects URL page navigation dynamic",
        projectId: "TP",
        status: 'In Progress',
        priority: 'High',
        createdBy: fakeUser,
        assignees: fakeUsers,
        dueDate: new Date(2026, 11, 30),
        createdAt: new Date(2026, 11, 29),
        updatedAt: new Date(),
    },
    {
        id: "TPT-003",
        title: "Sample Data",
        description: "Write fake data, for testing purposes.",
        projectId: "TP",
        status: 'Done',
        priority: 'High',
        createdBy: fakeUser,
        assignees: fakeUsers,
        dueDate: new Date(2026, 11, 30),
        createdAt: new Date(2026, 11, 29),
        updatedAt: new Date(2026, 11, 30),
    },
]