"use client"

import { Save } from "lucide-react"
import { useFormStatus } from "react-dom"
export default function SaveButton() {

    const { pending } = useFormStatus()
    return (
        <button
            type="submit"
            disabled={pending}
            aria-label="Save Task"
            className={`flex justify-center items-center gap-1 transition-colors
                ${pending
                    ? "text-green-900/50 cursor-not-allowed"
                    : "text-green-400 hover:text-green-500 hover:cursor-pointer"
                }
            `}
        >
            <Save size={16} />
        </button>
    )
}