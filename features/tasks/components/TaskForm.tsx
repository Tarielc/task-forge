import { createTask } from "../actions";
import { Task, TASK_PRIORITIES, TASK_STATUSES } from "../task";
import CancelButton from "../../../components/ui/buttons/CancelButton";
import SaveButton from "../../../components/ui/buttons/SaveButton";


const VARIANTS = {
    insert: {
        form: "flex flex-wrap items-center gap-3 p-4 mb-6 rounded-lg bg-(--task-hover)",
        title: "flex-1 font-semibold",
        description: "w-full order-last",
    },
    card: {
        form: "flex flex-col gap-2 text-sm",
        title: "font-semibold text-md",
        description: "min-h-20",
    },
    row: {
        form: "flex items-center gap-2 text-sm",
        title: "flex-1",
        description: "flex-1 h-8 resize-none",
    }
}

export default function TaskForm({
    action,
    variant,
    task,
    onCancel,
}: {
    action: (formData: FormData) => Promise<void>,
    variant: keyof typeof VARIANTS,
    task?: Task,
    onCancel?: () => void
}){
    const styles = VARIANTS[variant]

    return (
        <form action={action} className={styles.form}>
            <input className={styles.title} name="title" aria-label="Title" placeholder="Title" defaultValue={task?.title} required />

            <textarea className={styles.description} name="description" aria-label="Description" placeholder="Description" defaultValue={task?.description} />
            
            <select name="status" aria-label="Status" defaultValue={task?.status ?? "To-Do"} >
                {TASK_STATUSES.map(status => (<option key={status}>{status}</option>))}
            </select>

            <select name="priority" aria-label="Priority" defaultValue={task?.priority ?? "Medium"}>
                {TASK_PRIORITIES.map(priority => (<option key={priority}>{priority}</option>))}
            </select>

            <input name="dueDate" aria-label="Due Date" type="date" defaultValue={task?.dueDate?.toISOString().slice(0, 10)} />

            <SaveButton />
            {onCancel && <CancelButton onCancel={onCancel}/>}
        </form>
    )
}