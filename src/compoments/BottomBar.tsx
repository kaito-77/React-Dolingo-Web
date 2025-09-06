'use client'
import { useBottomBarItems } from "./LeftBar";
import type { Tab } from "./LeftBar";
import Link from "next/link";

const BottomBar = ({selectedTab} : {selectedTab: Tab | null}) => {
    const bottomBarItems = useBottomBarItems()
    return (
        <nav className="fixed bottom-0 left-0 right-0 z-20 border-t-2 border-[#e5e5e5] bg-white md:hidden">
            <ul className="flex h-[88px]">
                {bottomBarItems.map((item) => {
                    return (
                        <li
                            key={item.href}
                            className="flex flex-1 items-center justify-center"
                        >
                            <Link
                                href={item.href}
                                className={item.name === selectedTab ? "rounded-xl border-2 border-[#84d8ff] bg-[#ddfeff] px-2 py-1"
                                    : "px-2 py-1"
                                }
                            >
                                {item.icon}
                                <span className="sr-only">{item.name}</span>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}

export default BottomBar