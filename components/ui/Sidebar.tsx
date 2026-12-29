"use client"

import { Suspense, useState } from "react"
import { PanelLeftClose, PanelLeftOpen, Inbox, Folder, Users, LucideIcon, Settings, ChevronDown, ChevronRight } from "lucide-react"
import { PROJECTS } from "@/features/data/data"
import Link from "next/link"
import { usePathname } from "next/navigation"

export type NavItem = {
    name: string,
    icon: LucideIcon | null,
    
} & (
    | {
        href: string,
        children?: never
    }
    | {
        href?: never,
        children: {
            id: string,
            name: string,
            href: string,
        }[]
    }
)
    
    


const NAVIGATION: NavItem[] = [
    {
        name: "Inbox",
        href: "/workspace/inbox",
        icon: Inbox,
    },
    {
        name: "Project", // TODO: after adding database, modify to make this code part safe
        children: PROJECTS.map(project => ({
            id: project.id,
            name: project.name,
            href: `/workspace/project/${project.id}`
        })),
        icon: Folder,
    },
    {
        name: "People",
        href: "/workspace/people",
        icon: Users,
    },
    {
        name: "Settings",
        href: "/workspace/settings",
        icon: Settings,
    }
]

export default function Sidebar(){
    const [sideBar, setSideBar] = useState(true)

    return (
            <aside className={`
                ${sideBar ? "w-64" : "w-18"}
                bg-(--task-bg)
                transition-all duration-300 ease-in-out
                shrink-0
                p-4
            `}>
                <button onClick={() => setSideBar(prev => !prev)} className="pb-12">
                    {sideBar ? <PanelLeftClose size={24} /> : <PanelLeftOpen size={24} />}
                </button>

                <Suspense fallback={<div>Loading...</div>}>
                    <NavigationComponent sideBar={sideBar} />
                </Suspense>
            </aside>
    )
}

function NavigationComponent({sideBar}:{sideBar:boolean}) {

    const pathname = usePathname()

    return(
        <div>
            <ul className="flex flex-col gap-2">
                {NAVIGATION.map(item => (
                    item.children
                        ? (
                            <ExpandableNav
                                key={item.name}
                                item={item}
                                sideBar={sideBar}
                                pathname={pathname}
                            />
                        )
                        : (
                            <NavLink
                                key={item.name}
                                item={item}
                                sideBar={sideBar}
                                pathname={pathname}
                            />
                        )
                ))}
            </ul>
        </div>
    )
}

function NavLink({
    item,
    sideBar,
    pathname,
}: {
    item: NavItem,
    sideBar: boolean,
    pathname: string,
}) {

    const Icon = item.icon
    const isActive = pathname === item.href

    return (
        <li>
            <Link
                href={item.href!}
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
                {Icon && <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                    <Icon size={20} className="shrink-0" aria-hidden="true"/>
                </div>}
                {sideBar && <span>{item.name}</span>}
            </Link>

        </li>
    )
}

function ExpandableNav({
    item,
    sideBar,
    pathname
}: {
    item: NavItem,
    sideBar: boolean,
    pathname: string,
}) {
    const [isExtended, setIsExtended] = useState(true)

    const Icon = item.icon
    const isActive = item.children?.some(
        child => pathname === child.href
    )

    return(
        <>
            <li>
                <button
                    onClick={() => setIsExtended(prev => !prev)}
                    aria-expanded={isExtended}
                    aria-label={item.name}
                    className="
                        flex items-center gap-3 p-2 rounded-md h-12 w-full
                        text-(--foreground-muted)
                        hover:bg-(--background-accent)
                    ">
                    {Icon && <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                        <Icon size={20} className="shrink-0" aria-hidden="true"/>
                    </div>}
                    {sideBar && (
                        <>
                            <span>{item.name}</span>

                            <ChevronRight size={16} className={`
                                ml-auto transition-transform duration-200
                                ${isExtended ? "rotate-90" : ""}
                            `}/>
                        </>
                    )}
                </button>
            </li>

            {isExtended && sideBar && item.children?.map(child => {
                const isActive = pathname === child.href || pathname.startsWith(`${child.href}/`)
                return (
                    <li key={child.id}>
                        <Link
                            href={child.href}
                            aria-current={pathname === child.href ? "page" : undefined}
                            className={`
                                flex items-center h-8 pl-11 rounded-md
                                ${isActive
                                    ? "bg-(--background-accent) text-(--accent-color)"
                                    : "text-(--foreground-muted) hover:bg-(--background-accent)"
                                }
                            `}>
                            {child.name}
                        </Link>
                    </li>
                )
            })}
        </>
    )
}