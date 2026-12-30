import { db } from "./index"
import { users, projects, workspaces, tasks, userTask, userProject, userWorkspace } from "./schema"

async function main() {
    await db.insert(users).values([
        { id: "user1" },
        { id: "user2" },
        { id: "user3" },
    ]).onConflictDoNothing()

    await db.insert(workspaces).values({
        id: "MMW",
        name: "My Main Workspace",
        description: "This is workspace, where all my projects go.",
        ownerId: "user1",
    }).onConflictDoNothing()

    await db.insert(userWorkspace).values([
        {
            userId: "user1",
            workspaceId: "MMW",
            role: "admin"
        },
        {
            userId: "user2",
            workspaceId: "MMW",
            role: "member"
        },
        {
            userId: "user3",
            workspaceId: "MMW",
            role: "member"
        },
    ]).onConflictDoNothing()


    await db.insert(projects).values([
        {
            id: "TP",
            name: "Turbo Pack",
            description: "This is supposed to fix Turbo Pack Bugs",
            status: 'Active',
            workspaceId: "MMW",
            leadId: "user1",
            createdAt: new Date(2026, 11, 29),
            dueDate: new Date(2026, 11, 31),
        },
        {
            id: "CK",
            name: "Cookie Sales",
            description: "Manage and marketing for cookies company.",
            status: 'Planned',
            workspaceId: "MMW",
            leadId: "user2",
            createdAt: new Date(2026, 10, 1),
            dueDate: null,
        },
    ]).onConflictDoNothing()

    await db.insert(userProject).values([
        {
            userId: "user2",
            projectId: "CK",
            role: "moderator"
        },
        {
            userId: "user1",
            projectId: "CK",
            role: "member"
        },
        {
            userId: "user1",
            projectId: "TP",
            role: "moderator"
        },
        {
            userId: "user2",
            projectId: "TP",
            role: "member"
        },
        {
            userId: "user3",
            projectId: "TP",
            role: "member"
        },
    ]).onConflictDoNothing()


    await db.insert(tasks).values([
        {
            id: "TPT-001",
            title: "Sample Data",
            description: "Write fake data, for testing purposes.",
            projectId: "TP",
            status: 'Done',
            priority: 'High',
            createdBy: "user1",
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
            createdBy: "user2",
            dueDate: new Date(2026, 11, 30),
            createdAt: new Date(2026, 11, 29),
            updatedAt: new Date(),
        },
        {
            id: "TPT-003",
            title: "Task 3",
            description: "Random extra task, nothing special.",
            projectId: "TP",
            status: 'Done',
            priority: 'High',
            createdBy: "user1",
            dueDate: new Date(2026, 11, 30),
            createdAt: new Date(2026, 11, 29),
            updatedAt: new Date(2026, 11, 30),
        },
    ]).onConflictDoNothing()

    await db.insert(userTask).values([
        {
            userId: "user1",
            taskId: "TPT-001"
        },
        {
            userId: "user1",
            taskId: "TPT-002"
        },
        {
            userId: "user1",
            taskId: "TPT-003"
        },
        {
            userId: "user2",
            taskId: "TPT-001"
        },
        {
            userId: "user2",
            taskId: "TPT-002"
        },
        {
            userId: "user3",
            taskId: "TPT-001"
        }
    ]).onConflictDoNothing()


    console.log("Sample data added")
}


main()
    .catch((error) => {
        console.error(error)
        process.exitCode=1
    })
    .finally(() => db.$client.end())