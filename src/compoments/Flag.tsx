'use client'
import _flagsSvg from "../../public/flags.svg"
import type { StaticImageData } from "next/image"
import type { Language } from "@/utils/languages"

const flagsSvg = _flagsSvg as StaticImageData     // 类型断言

export const Flag = ({language, width = 84}: {language: Language; width?: number}) => {
    const height = width * (19.3171 / 24)
    return (
        <svg viewBox={language.viewBox} style={{height, width}}>
            <image
                href={flagsSvg.src}
                height={flagsSvg.height}
                width={flagsSvg.width}
            >
            </image>
        </svg>
    )
}