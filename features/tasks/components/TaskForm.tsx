import { createTask } from "../actions";
import { TASK_PRIORITIES, TASK_STATUSES } from "../task";

export default function TaskForm({
    projectId
}: {
    projectId: string
}){
    const createTaskInProject = createTask.bind(null, projectId)

    return (
        <form action={createTaskInProject} className="bg-(--task-hover)">
            <input name="title" aria-label="Title" placeholder="Title" required />
            <textarea name="description" aria-label="Description" placeholder="Description" />
            <select name="status" aria-label="Status" defaultValue={"To-Do"}>
                {TASK_STATUSES.map(status => (<option key={status}>{status}</option>))}
            </select>
            <select name="priority" aria-label="Priority" defaultValue={"Medium"}>
                {TASK_PRIORITIES.map(priority => (<option key={priority}>{priority}</option>))}
            </select>
            <input name="dueDate" aria-label="Due Date" type="date" />

            <button type="submit">Save</button>
        </form>
    )
}