import { Pencil } from "lucide-react"

export default function EditButton({
    onEdit
}: {
    onEdit: () => void
}){
    return (
        <button
            type="button"
            onClick={onEdit}
            className="flex justify-center items-center transition-colors text-gray-400 hover:text-gray-500 hover:cursor-pointer"
        >
            <Pencil size={16} />
        </button>
    )
}