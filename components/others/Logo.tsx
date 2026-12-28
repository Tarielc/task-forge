import Link from "next/link";

export default function Logo() {
    return (
        <Link href="/" aria-label="Go to homepage"
            className="block text-3xl pb-2"
        >
            TaskForge
        </Link>
    )
}