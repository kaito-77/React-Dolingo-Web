'use client'
import LeftBar from "@/compoments/LeftBar";
import UnitSection from "@/compoments/UnitSection";
import RightBar from "@/compoments/RightBar";
import { TopBar } from "@/compoments/TopBar";
import BottomBar from "@/compoments/BottomBar";
import { units } from "@/utils/units";
import { PracticeExerciseSvg, UpArrowSvg } from "@/compoments/Svgs";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

export default function Learn () {

    const [scrollY, setScrollY] = useState(false)
    const prevScrollYRef = useRef(0);

    useEffect(() => {
        const updateScrollY = () => {
            const currentScrollY = globalThis.scrollY
            if(globalThis.scrollY > 100 && prevScrollYRef.current <= 100)
                setScrollY(true)
            else if (currentScrollY <= 100 && prevScrollYRef.current > 100)
                setScrollY(false)
            prevScrollYRef.current = currentScrollY
        }   // 关注
        updateScrollY()
        document.addEventListener("scroll", updateScrollY)
        return () => document.removeEventListener("scroll", updateScrollY)
    }, [])

    return (
        <>
            <TopBar />
            <LeftBar selectedTab={"Learn"} />
            <div className="flex justify-center gap-3 pt-14 bg-white sm:p-6 sm:pt-10 md:ml-24 lg:ml-64 lg:gap-12 font-sans">
                <div className="flex max-w-2xl grow flex-col">
                    {units.map((unit) => (
                        <UnitSection unit={unit} key={unit.unitNumber} />
                    ))}
                    {/* 然后是两个悬浮按钮 */}
                    <div className="sticky bottom-28 left-0 right-0 flex items-end justify-between">
                        <Link
                            href={"/lesson?practice"}
                            className="absolute left-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-b-4 border-gray-200 bg-white transition hover:bg-gray-50 hover:brightness-90 md:left-0"
                        >
                            <span className="sr-only">Pracice exercise</span>
                            <PracticeExerciseSvg className="h-8 w-8" />
                        </Link>
                        {scrollY && (<button
                            className="absolute right-4 flex h-14 w-14 items-center justify-center self-end rounded-2xl border-2 border-b-4 border-gray-200 bg-white transition hover:bg-gray-50 hover:brightness-90 md:right-0"
                            onClick={() => scrollTo(0, 0)}
                        >
                            <span className="sr-only">Jump to top</span>
                            <UpArrowSvg />
                        </button>)
                        }
                    </div>
                </div>
                <RightBar />
            </div>
            <BottomBar selectedTab={"Learn"} />
        </>
    )
}