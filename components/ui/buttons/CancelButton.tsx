import { X } from "lucide-react"

export default function CancelButton({
    onCancel
}: {
    onCancel: () => void
}) {
    return (
        <button
            type="button"
            onClick={onCancel}
            className="flex justify-center items-center transition-colors text-gray-400 hover:text-gray-500 hover:cursor-pointer"
        >
            <X size={16} />
        </button>
    )
}