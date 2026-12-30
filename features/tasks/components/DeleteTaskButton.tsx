import { useTransition } from "react";
import { Task } from "../task";
import { deleteTask } from "../actions";

export default function DeleteTaskButton({
    task
}: {
    task: Task
}) {
    const [isPending, startTransition] = useTransition()

    function handleDelete() {
        startTransition(async () => {
            await deleteTask(task.id)
        })
    }

    return (
        <button type="button" onClick={handleDelete} disabled={isPending}>
            {isPending ? "Deleting..." : "Delete"}
        </button>
    )
}