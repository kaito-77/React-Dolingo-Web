'use client'
import React, { useRef } from "react";
import { useBoundStore } from "@/hooks/useBoundStore";
import { ChevronLeftSvg, ChevronRightSvg } from "./Svgs";
import languages from "@/utils/languages";
import Link from "next/link";
import { Flag } from "./Flag";

// useRef不会重新渲染，用来做轮播 

declare global {
    interface Element {
        offsetLeft: number
    }
}

const scrollCarousel = ({
    container,
    startIndexRef,
    endIndex,
}: {
    container: Element;
    startIndexRef: React.RefObject<number>;
    endIndex: number;
}) => {
    const startIndex = startIndexRef.current
    const startChild = container.children[startIndex]
    const endChild = container.children[endIndex]

    if(!startChild || !endChild)
        return

    const startX = startChild.offsetLeft - container.offsetLeft      // 偏移值
    const endX = endChild.offsetLeft - container.offsetLeft

    const startTime = Date.now()
    const intervalTime = 500
    const endTime = Date.now() + intervalTime

    const tick = () => {
        const nowTime = Date.now()
        if(nowTime >= endTime) {
            container.scrollTo(endX, 0)
            return
        }

        const dx = ((nowTime - startTime) / intervalTime) * (endX - startX)
        container.scrollTo(startX + dx, 0)
        requestAnimationFrame(tick)      // 每一帧结束时调用 tick 函数
    }

    tick()
    startIndexRef.current = endIndex
}

const scrollCarouselLeft = ({
    languagesContainer,
    startIndexRef,
    lastLanguageIndex,
}: {
    languagesContainer: React.RefObject<HTMLDivElement | null>;
    startIndexRef: React.RefObject<number>;
    lastLanguageIndex: number;
}) => {
    const container = languagesContainer.current
    if(!container)
        return

    const startIndex = startIndexRef.current
    const endIndex = startIndex === 0 ? lastLanguageIndex : Math.max(0, startIndex - 2)
    scrollCarousel({container, startIndexRef, endIndex})
}

const scrollCarouselRight = ({
    languagesContainer,
    startIndexRef,
    lastLanguageIndex,
}: {
    languagesContainer: React.RefObject<HTMLDivElement | null>;
    startIndexRef: React.RefObject<number>;
    lastLanguageIndex: number;
}) => {
    const container = languagesContainer.current
    if(!container)
        return

    const startIndex = startIndexRef.current
    const endIndex = startIndex >= lastLanguageIndex ? 0 : (startIndex + 2) % container.children.length
    scrollCarousel({container, startIndexRef, endIndex})
}

export const LanguageCarousel = () => {
    const setLanguage = useBoundStore((state) => state.setLanguage)
    const startIndexRef = useRef(0)
    const languagesContainer = useRef<null | HTMLDivElement>(null)
    const lastLanguageIndex = 19

    return (
        <article className="absolute bottom-0 left-0 right-0 hidden h-20 items-center justify-center bg-[#0a4a82] text-white md:flex">
            <div className="flex w-full max-w-5xl justify-between">
                {/* 左边轮播按钮 */}
                <button
                    className="opacity-50"
                    onClick={() => scrollCarouselLeft({
                        languagesContainer,
                        startIndexRef,
                        lastLanguageIndex
                    })}
                >
                    <ChevronLeftSvg />
                    {/* 使用 sr-only 在视觉上隐藏元素，但不会在屏幕阅读器中隐藏它 */}
                    <span className="sr-only">Scroll left</span>     
                </button>
                {/* 内容 */}
                <div
                    className="flex items-center gap-6 overflow-x-hidden"
                    ref={languagesContainer}
                >
                    {languages.map((language) => {
                        return (
                            <Link
                                key={language.code}
                                className="flex items-center gap-2"
                                href={"/learn"}
                                onClick={() => setLanguage(language)}
                            >
                            <Flag language={language} width={40} />
                            <span className="text-sm font-bold uppercase" >{language.name}</span>
                            </Link>
                        )
                    })}
                </div>

                {/* 右边轮播按钮 */}
                <button
                    className="opacity-50"
                    onClick={() => scrollCarouselRight({
                        languagesContainer,
                        startIndexRef,
                        lastLanguageIndex
                    })}
                >
                    <ChevronRightSvg />
                    {/* 使用 sr-only 在视觉上隐藏元素，但不会在屏幕阅读器中隐藏它 */}
                    <span className="sr-only">Scroll left</span>     
                </button>
            </div>
        </article>
    )

}