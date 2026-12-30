import { createTask } from "../actions";
import { Task, TASK_PRIORITIES, TASK_STATUSES } from "../task";

export default function TaskForm({
    action,
    task
}: {
    action: (formData: FormData) => Promise<void>,
    task?: Task
}){
    return (
        <form action={action} className="bg-(--task-hover)">
            <input name="title" aria-label="Title" placeholder="Title" defaultValue={task?.title} required />

            <textarea name="description" aria-label="Description" placeholder="Description" defaultValue={task?.description} />
            
            <select name="status" aria-label="Status" defaultValue={task?.status ?? "To-Do"} >
                {TASK_STATUSES.map(status => (<option key={status}>{status}</option>))}
            </select>

            <select name="priority" aria-label="Priority" defaultValue={task?.priority ?? "Medium"}>
                {TASK_PRIORITIES.map(priority => (<option key={priority}>{priority}</option>))}
            </select>

            <input name="dueDate" aria-label="Due Date" type="date" defaultValue={task?.dueDate?.toISOString().slice(0, 10)} />

            <button type="submit">Save</button>
        </form>
    )
}