'use client'
import { useBoundStore } from "@/hooks/useBoundStore"
import type { Unit, TileType } from "@/utils/units"
import { units } from "@/utils/units"
import { GuidebookSvg,
        ActiveBookSvg,
        LockedBookSvg,
        CheckmarkSvg,
        LockedDumbbellSvg,
        FastForwardSvg,
        GoldenBookSvg,
        GoldenDumbbellSvg,
        GoldenTreasureSvg,
        GoldenTrophySvg,
        LessonCompletionSvg0,
        LessonCompletionSvg1,
        LessonCompletionSvg2,
        LessonCompletionSvg3,
        LockSvg,
        StarSvg,
        LockedTreasureSvg,
        LockedTrophySvg,
        ActiveTreasureSvg,
        ActiveTrophySvg,
        ActiveDumbbellSvg,
 } from "./Svgs"
import { useRouter } from "next/navigation"
import { useState, useEffect, useCallback, useRef, Fragment } from "react"
import React from "react"
import Link from "next/link"


type TileStatus = "LOCKED" | "ACTIVE" | "COMPLETE";

const tileStatus = (i: number, lessonsCompleted: number, unitNumber: number): TileStatus => {   // 问题：findIndex查找为负值，因为引用不相等，但是利用tile去查找可能导致description雷同
    const lessonsPerTile = 4                         
    const tilesCompleted = Math.floor(lessonsCompleted / lessonsPerTile)   // 共完成的tiles总数
    // const tiles =  units.flatMap((unit) => unit.tiles)
    let temp = 1
    let tileIndex = 0
    while(temp < unitNumber) {
        tileIndex += units[temp-1].tiles.length
        temp++
    }
    tileIndex += i

    if(tileIndex < tilesCompleted)
        return "COMPLETE"
    if(tileIndex > tilesCompleted)
        return "LOCKED"
    return "ACTIVE"
}

const TileIcon = ({tileType, status} : {
    tileType: TileType;
    status: TileStatus
}) => {
    switch (tileType) {
        case "star":
            return status === "COMPLETE" ? (
                <CheckmarkSvg />
            ) : status === "ACTIVE" ? (
                <StarSvg />
            ) : (
                <LockSvg />
            );
        case "book":
            return status === "COMPLETE" ? (
                <GoldenBookSvg />
            ) : status === "ACTIVE" ? (
                <ActiveBookSvg />
            ) : (
                <LockedBookSvg />
            );
        case "dumbbell":
            return status === "COMPLETE" ? (
                <GoldenDumbbellSvg />
            ) : status === "ACTIVE" ? (
                <ActiveDumbbellSvg />
            ) : (
                <LockedDumbbellSvg />
            );
        case "fast-forward":
            return status === "COMPLETE" ? (
                <CheckmarkSvg />
            ) : status === "ACTIVE" ? (
                <StarSvg />
            ) : (
                <FastForwardSvg />
            );
        case "treasure":
            return status === "COMPLETE" ? (
                <GoldenTreasureSvg />
            ) : status === "ACTIVE" ? (
                <ActiveTreasureSvg />
            ) : (
                <LockedTreasureSvg />
            );
        case "trophy":
            return status === "COMPLETE" ? (
                <GoldenTrophySvg />
            ) : status === "ACTIVE" ? (
                <ActiveTrophySvg />
            ) : (
                <LockedTrophySvg />
            );
    }
}

const getTileColors = ({
    tileType,
    status,
    defaultColors
} : {
    tileType: TileType;
    status: TileStatus;
    defaultColors: `border-${string} bg-${string}`;
}): `border-${string} bg-${string}` => {
    switch(status) {
        case "LOCKED":
            if(tileType === "fast-forward")
                return defaultColors
            return "border-[#b7b7b7] bg-[#e5e5e5]"
        case "COMPLETE":
            return "border-yellow-500 bg-yellow-400";
        case "ACTIVE":
            return defaultColors
    }
}

// React.HTMLAttributes<SVGElement>["style"] 运算符“>”不能应用于类型“boolean”和“string[]”
const LessonCompletionSvg = ({
    LessonCompleted,
    status,
    style = {}
}: {
    LessonCompleted: number;
    status: TileStatus;
    style?: React.HTMLAttributes<SVGElement>["style"];
}) => {
    if(status !== "ACTIVE") 
        return null
    switch (LessonCompleted % 4) {
        case 0:
            return <LessonCompletionSvg0 style={style} />
        case 1:
            return <LessonCompletionSvg1 style={style} />
        case 2:
            return <LessonCompletionSvg2 style={style} />
        case 3:
            return <LessonCompletionSvg3 style={style} />
        default:
            return null
    }
}

const tileLeftClassNames = [      // 位移
  "left-0",
  "left-[-45px]",
  "left-[-70px]",
  "left-[-45px]",
  "left-0",
  "left-[45px]",
  "left-[70px]",
  "left-[45px]",
] as const;

type TileLeftClassName = (typeof tileLeftClassNames)[number];

const getTileLeftClassName = ({
    index,
    unitNumber,
    tilesLength,
}: {
    index: number;
    unitNumber: number;
    tilesLength: number;
}): TileLeftClassName => {
    if(index >= tilesLength - 1)
        return "left-0"
    const classNames = unitNumber % 2 === 1 ? tileLeftClassNames : [...tileLeftClassNames.slice(4), ...tileLeftClassNames.slice(0, 4)]
    return classNames[index % classNames.length] ?? "left-0"
}

const tileTooltipLeftOffsets = [140, 95, 70, 95, 140, 185, 210, 185] as const;

type TileTooltipLeftOffset = (typeof tileTooltipLeftOffsets)[number];

const getTileTooltipLeftOffset = ({
    index,
    unitNumber,
    tilesLength
}: {
    index: number;
    unitNumber: number;
    tilesLength: number;
}): TileTooltipLeftOffset => {
    if(index >= tilesLength - 1)
        return tileTooltipLeftOffsets[0]

    const offsets = unitNumber % 2 === 1 ? tileTooltipLeftOffsets : [    // 倍数 顺序颠倒
        ...tileTooltipLeftOffsets.slice(4),
        ...tileTooltipLeftOffsets.slice(0, 4)
    ]
    return offsets[index % offsets.length] ?? tileTooltipLeftOffsets[0]
}

const TileTooltip = ({
    selectedTile,
    index,
    unitNumber,
    tilesLength,
    description,
    status,
    closeTooltip,
}: {
    selectedTile: number | null;
    index: number;
    unitNumber: number;
    tilesLength: number;
    description: string;
    status: TileStatus;
    closeTooltip: () => void;
}) => {
    const tileTooltipRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const containsTileTooltip = (event: MouseEvent) => {
            if(selectedTile !== index)   // 疑问
                return
            const clickIsinsideTooltip = tileTooltipRef.current?.contains(
                event.target as Node
            )
            if(clickIsinsideTooltip)
                return
            closeTooltip()
        }
        window.addEventListener("click", containsTileTooltip, true)
        return () => window.removeEventListener("click", containsTileTooltip, true)   // 参考

    }, [selectedTile, tileTooltipRef, index, closeTooltip])

    const unit = units.find((unit) => unit.unitNumber === unitNumber)
    const activeBackgroundColor = unit?.backgroundColor ?? "bg-green-500"    // 注意：空值合并运算符
    const activeTextColor = unit?.textColor ?? "text-green-500"
    return (
        <div
            className={[
                "relative h-0 w-full",
                index === selectedTile ? "" : "invisible",
            ].join(" ")}     // 参考
            ref={tileTooltipRef}
        >
            <div
                className={["absolute z-30 flex w-[300px] flex-col gap-4 rounded-xl p-4 font-bold transition-all duration-300",
                    status === "ACTIVE" ? activeBackgroundColor : status === "LOCKED" ? "border-2 border-gray-200 bg-gray-100" : "bg-yellow-400",
                    index === selectedTile ? "top-4 scale-100" : "-top-14 scale-0"
                ].join(" ")}
                style={{left: "calc(50% - 150px)"}}
            >
            {/* 三角标识 */}
                <div
                    className={[
                        "absolute left-[140px] top-[-8px] h-4 w-4 rotate-45",
                        status === "ACTIVE"
                        ? activeBackgroundColor
                        : status === "LOCKED"
                            ? "border-l-2 border-t-2 border-gray-200 bg-gray-100"
                            : "bg-yellow-400",
                    ].join(" ")}
                    style={{
                        left: getTileTooltipLeftOffset({ index, unitNumber, tilesLength }),
                    }}
                ></div>
                <div
                    className={["text-lg", status === "ACTIVE" ? "text-white" : status === "LOCKED" ? "text-gray-400" : "text-yellow-600"].join(" ")}
                >
                    {description}
                </div>
                {
                    status === "ACTIVE" ? (
                        <Link
                            href={"/lesson"}
                            className={["flex w-full items-center justify-center rounded-xl border-b-4 border-gray-200 bg-white p-3 uppercase", activeTextColor].join(" ")}
                        >
                            Start +10 XP
                        </Link>
                    ) : status === "LOCKED" ? (
                        <button
                            className="w-full rounded-xl bg-gray-200 p-3 uppercase text-gray-400"   // 参考
                            disabled
                        >
                            Locked
                        </button>
                    ) : (
                        <Link
                            href={"/lesson"}
                            className="flex w-full items-center justify-center rounded-xl border-b-4 border-yellow-200 bg-white p-3 uppercase text-yellow-400"
                        >
                            Practice +5 XP
                        </Link>
                    )
                }
            </div>
        </div>
    )
}

const UnitHeader = ({
    unitNumber,
    description,
    backgroundColor,
    borderColor
} : {
    unitNumber: number;
    description: string;
    backgroundColor: `bg-${string}`
    borderColor: `border-${string}`
}) => {
    const language = useBoundStore((x) => x.language)   // 这语言是来干嘛的
    return (
        <article className={["max-w-2xl text-white sm:rounded-xl", backgroundColor].join(" ")}>
            <header className="flex items-center justify-between gap-4 p-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-2xl font-bold">Unit {unitNumber}</h2>
                    <p className="text-lg">{description}</p>
                </div>
                <Link
                    href={`https://duolingo.com/guidebook/${language.code}/${unitNumber}`}
                    className={["flex items-center gap-3 rounded-2xl border-2 border-b-4 p-3 transition hover:text-gray-100", borderColor].join(" ")}
                >
                    <GuidebookSvg />
                    <span className="sr-only font-bold uppercase lg:not-sr-only">
                        Guidebook
                    </span>
                </Link>
            </header>
        </article>
    )
}

const HoverLabel = ({   // 下悬浮一启动这个就自动关闭了？
    text,
    textColor
}: {
    text: string;
    textColor: `text-${string}`;
}) => {
    const hoverElement = useRef<HTMLDivElement | null>(null)
    const [width, setWidth] = useState(72)

    useEffect(() => {
        setWidth(hoverElement.current?.clientWidth ?? width)
    }, [hoverElement.current?.clientWidth, width])

    return (
        <div
            className={`absolute z-10 w-max animate-bounce rounded-lg border-2 border-gray-200 bg-white px-3 py-2 font-bold uppercase ${textColor}`}
            style={{
                top:"-25%",
                left:`calc(50% - ${width / 2}px)`
            }}
            ref={hoverElement}
        >
            {text}
            {/* 倒三角, 一个方块遮一半 */}
            <div
                className="absolute h-3 w-3 rotate-45 border-b-2 border-r-2 border-gray-200 bg-white"
                style={{left:"calc(50% - 8px)", bottom:"-8px"}}   // 注意空格
            ></div>
        </div>
    )
}


const UnitSection = ({unit} : {unit: Unit}) => {
    const router = useRouter()
    const [selectedTile, setSelectedTile] = useState<null | number>(null)

    useEffect(() => {
        const unselectTile = () => setSelectedTile(null)
        window.addEventListener("scroll", unselectTile)      // 这里有监听事件
        return () => window.removeEventListener("scroll", unselectTile)
    }, [])

    const closeTooltip = useCallback(() => setSelectedTile(null), [])

    const lessonsCompleted = useBoundStore((x) => x.lessonsCompleted)
    const increaseLessonsCompleted = useBoundStore((x) => x.increaseLessonsCompleted)
    const increaseLingots = useBoundStore((x) => x.increaseLingots)

    return (
        <>
            <UnitHeader unitNumber={unit.unitNumber} description={unit.description} backgroundColor={unit.backgroundColor} borderColor={unit.borderColor} />
            <div className="relative mb-8 mt-[67px] flex max-w-2xl flex-col items-center gap-4">
                {
                    unit.tiles.map((tile, i) => {
                        const status = tileStatus(i, lessonsCompleted, unit.unitNumber)
                        return (
                            <Fragment key={i}>
                                {(() => {
                                    switch (tile.type) {
                                        case "star":
                                        case "book":
                                        case "dumbbell":
                                        case "trophy":
                                        case "fast-forward":
                                            if(tile.type === "trophy" && status === "COMPLETE") {   // 这个具体来说是什么样子？终点，complete也要固定吗,完成的终点
                                                return (
                                                    <div className="relative">
                                                        <TileIcon tileType={tile.type} status={status} />
                                                        <div className="absolute left-0 right-0 top-6 flex justify-center text-lg font-bold text-yellow-700">
                                                            {unit.unitNumber}
                                                        </div>
                                                    </div>
                                                )
                                            }
                                            return (
                                                <div
                                                    className={["relative -mb-4 h-[93px] w-[98px]",
                                                        getTileLeftClassName({
                                                            index: i,
                                                            unitNumber: unit.unitNumber,
                                                            tilesLength: unit.tiles.length
                                                        })
                                                    ].join(" ")}
                                                >
                                                    {
                                                        tile.type === "fast-forward" && status === "LOCKED" ? (
                                                            <HoverLabel 
                                                                text="Jump here"
                                                                textColor={unit.textColor}
                                                            />
                                                        ) : selectedTile !== i && status === "ACTIVE" ? (
                                                            <HoverLabel text="Start" textColor={unit.textColor} />
                                                        ) : null
                                                    }
                                                    <LessonCompletionSvg LessonCompleted={lessonsCompleted} status={status} />
                                                    <button
                                                        className={["absolute m-3 rounded-full border-b-8 p-4 cursor-pointer",
                                                            getTileColors({
                                                                tileType: tile.type,
                                                                status,
                                                                defaultColors: `${unit.borderColor} ${unit.backgroundColor}`
                                                            })
                                                        ].join(" ")}
                                                        onClick={() => {
                                                            if (tile.type === "fast-forward" && status === "LOCKED") {
                                                                void router.push(`/lesson?fast-forward=${unit.unitNumber}`)
                                                                return
                                                            }
                                                            setSelectedTile(i)     // 从这里（只是）触发弹窗, 记录的是i
                                                        }}
                                                    >
                                                        <TileIcon tileType={tile.type} status={status} />
                                                        <span className="sr-only">Show lesson</span>
                                                    </button>
                                                </div>
                                            )
                                        case "treasure":
                                            return (
                                                <div
                                                    className={["relative -mb-4",
                                                        getTileLeftClassName({
                                                            index: i,
                                                            unitNumber: unit.unitNumber,
                                                            tilesLength: unit.tiles.length
                                                        })
                                                    ].join(" ")}
                                                    onClick={() => {
                                                        if(status === "ACTIVE") {
                                                            increaseLessonsCompleted(4)
                                                            increaseLingots(1)   // 这是真正的tile数吗
                                                        }
                                                    }}
                                                    role="button"
                                                    tabIndex={status === "ACTIVE" ? 0 : undefined}
                                                    aria-hidden={status !== "ACTIVE"}
                                                    aria-label={status === "ACTIVE" ? "Collect reward" : ""}
                                                >
                                                    {status === "ACTIVE" && (
                                                        <HoverLabel text="Open" textColor="text-yellow-400" />
                                                    )}
                                                    <TileIcon tileType={tile.type} status={status} />
                                                </div>
                                            )
                                    }
                                })()}     
                                {/* ()() 需要执行匿名函数并返回node */}
                                <TileTooltip
                                    selectedTile={selectedTile}
                                    index={i}
                                    unitNumber={unit.unitNumber}
                                    tilesLength={unit.tiles.length}
                                    description={(() => {
                                        switch (tile.type) {
                                            case "book":
                                            case "dumbbell":
                                            case "star":
                                                return tile.description
                                            case "fast-forward":
                                                return status === "LOCKED" ? "Jump here?" : tile.description
                                            case "trophy":
                                                return `Unit ${unit.unitNumber} review`
                                            case "treasure":
                                                return ""
                                        }
                                    })()}
                                    status={status}
                                    closeTooltip={closeTooltip}
                                />
                            </Fragment>
                        )
                    })
                }
            </div>
        </>
    )
}

export default UnitSection