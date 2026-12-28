"use client"

import { Suspense, useState } from "react"
import { PanelLeftClose, PanelLeftOpen, Inbox, Folder, Users, LucideIcon, Settings } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Sidebar({
    className
}: {
    className?: string
}){
    const [active, setActive] = useState(true)

    return (
            <aside className={`
                ${active ? "w-64" : "w-18"}
                bg-[#1c1c1c]
                transition-all duration-300 ease-in-out
                shrink-0
                p-4
            `}>
                <button onClick={() => setActive(prev => !prev)} className="pb-12">
                    {active ? <PanelLeftClose size={24} /> : <PanelLeftOpen size={24} />}
                </button>

                <Suspense fallback={<div>Loading...</div>}>
                    <Navigation active={active} />
                </Suspense>
            </aside>
    )
}

function Navigation({active}:{active:boolean}) {

    const pathname = usePathname()

    const links: {
        icon: LucideIcon,
        name:string,
        href:string,
    }[] = [
        {icon: Inbox, name: "Inbox", href: "/workspace/inbox"},
        {icon: Folder, name: "Project", href: "/workspace/project"},
        {icon: Users, name: "People", href: "/workspace/people"},
        {icon: Settings, name: "Settings", href: "/workspace/settings"}
    ]

    return(
        <div>
            <ul className="flex flex-col gap-2">
                {links.map(link => {
                    const Icon = link.icon
                    const isActive = pathname === link.href

                    return(
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                aria-current={isActive ? "page" : undefined}
                                className={`
                                    flex items-center gap-3 p-2 rounded-md
                                    h-12
                                    ${isActive
                                        ? "bg-(--background-accent) text-(--accent-color)"
                                        : "text-(--foreground-muted) hover:bg-(--background-accent)"
                                    }
                                `}
                            >
                                <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                                    <Icon size={20} className="shrink-0" aria-hidden="true"/>
                                </div>
                                {active && <span>{link.name}</span>}
                            </Link>

                        </li>
                    )
                })}
            </ul>
        </div>
    )
}