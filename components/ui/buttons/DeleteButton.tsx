import { useTransition } from "react";
import { Task } from "../../../features/tasks/task";
import { deleteTask } from "../../../features/tasks/actions";
import { Trash } from "lucide-react";

export default function DeleteButton({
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
        <button
            type="button"
            onClick={handleDelete}
            disabled={isPending}
            className={`flex justify-center items-center transition-colors
                ${isPending
                    ? "text-red-900/50 cursor-not-allowed"
                    : "text-red-400 hover:text-red-500 hover:cursor-pointer"
                }
            `}
        >
            <Trash size={16} />
        </button>
    )
}