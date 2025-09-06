'use client'
import { useRouter } from "next/navigation";
import {LeaderboardExplanationSection, LeaderboardProfile} from "@/compoments/LeaderboardExplanationSection";
import dayjs from "dayjs";
import { useBoundStore } from "@/hooks/useBoundStore";
import { useEffect } from "react";
import Link from "next/link";
import { useLeaderBoardUsers } from "@/hooks/useLeaderBoard";
import LeftBar from "@/compoments/LeftBar";
import BottomBar from "@/compoments/BottomBar";
import { BronzeLeagueSvg, LeaderboardBannerSvg, LockedLeaderboardSvg, LockedLeagueSvg } from "@/compoments/Svgs";

type TimeLeftUnit = "days" | "hours" | "minutes";

const timeUntilStartOfWeek = (units: TimeLeftUnit): number => {
    const startOfWeekDay = 0      // 周日
    const startOfWeekHour = 20     // 晚8
    const daysAhead = dayjs().day() === startOfWeekDay && dayjs().hour() < startOfWeekDay
        ? 0 : 7 - dayjs().day()
    // 距离下周日20:00约~天
    const startOfWeek = dayjs().startOf("day").add(startOfWeekHour, "hours").add(daysAhead, "day")
    return startOfWeek.diff(dayjs(), units)
}

const timeLeft = (): `${number} ${TimeLeftUnit}` => {
    if(timeUntilStartOfWeek("days") > 0) {
        return `${timeUntilStartOfWeek("days")} days`
    }
    if(timeUntilStartOfWeek("hours") > 0) {
        return `${timeUntilStartOfWeek("hours")} hours`
    }
    return `${timeUntilStartOfWeek("minutes")} minutes`
}

const LeaderBoard = () => {
    const router = useRouter()
    const loggedIn = useBoundStore((x) => x.loggedIn)
    const lessonCompleted = useBoundStore((x) => x.lessonsCompleted)

    useEffect(() => {     // 以防使用链接进入
        if(!loggedIn)
            void router.push("/")
    }, [loggedIn, router])

    const lessonToUnlockLeaderBoard = 10
    const lessonsRemainingToUnlockLeaderBoard = lessonToUnlockLeaderBoard - lessonCompleted
    const leaderBoardIsUnlicked = lessonCompleted >= lessonToUnlockLeaderBoard

    const leaderboardLeague = "Bronze League"

    const leaderboardUsers = useLeaderBoardUsers()

    return (
        <div className="bg-white font-sans text-black">
            <LeftBar selectedTab={"Leaderboards"} />
            <div className="flex justify-center gap-3 pt-14 md:ml-24 md:p-6 md:pt-10 lg:ml-64 lg:gap-12">
                <div className="flex w-full max-w-xl flex-col items-center gap-5 pb-28 md:px-5">
                    {!leaderBoardIsUnlicked && (
                        <>
                            <LeaderboardBannerSvg />
                            <h1 className="text-center text-2xl font-bold text-gray-700">
                                Unlock Leaderboards!
                            </h1>
                            <p className="text-center text-lg text-gray-500">
                            Complete {lessonsRemainingToUnlockLeaderBoard} more lesson
                            {lessonsRemainingToUnlockLeaderBoard === 1 ? "" : "s"} to start
                            competing
                            </p>
                            <Link
                                href="/lesson?practice"
                                className="w-fit rounded-2xl border-2 border-b-4 border-gray-200 px-16 py-2 text-center font-bold uppercase text-blue-400 transition hover:bg-gray-50 hover:brightness-90"
                            >
                                Start a lesson
                            </Link>
                            <div className="h-5"></div>
                            {/* 一个svg集合 */}
                            <LockedLeaderboardSvg />
                        </>
                    )}
                    {leaderBoardIsUnlicked && (
                       <>
                        <div className="sticky top-0 -mt-14 flex w-full flex-col items-center gap-5 bg-white pt-14">
                            <div className="flex items-center gap-5">
                                <BronzeLeagueSvg className="h-fit w-20" />
                                <LockedLeagueSvg />
                                <LockedLeagueSvg />
                                <LockedLeagueSvg />
                                <LockedLeagueSvg />
                            </div>
                            <h1 className="text-2xl font-bold">{leaderboardLeague}</h1>
                            <div className="flex w-full flex-col items-center gap-1 pb-5">
                                <p className="text-lg text-gray-500">
                                    Top 20 advance to the next league
                                </p>
                                <time className="font-bold text-yellow-400">
                                    {timeLeft()}
                                </time>
                            </div>
                            <div className="w-full border-b-2 border-gray-200"></div>
                        </div>
                        <div className="w-full">
                            {leaderboardUsers.map((user, i) => {
                                return (
                                    <LeaderboardProfile
                                        key={i}
                                        place={i + 1}
                                        name={user.name}
                                        xp={user.xp}
                                        isCurrentUser={user.isCurrentUser}
                                    />
                                )
                            })}
                        </div>
                       </> 
                    )}
                </div>
                {!leaderBoardIsUnlicked && <LeaderboardExplanationSection />}
            </div>
            <BottomBar selectedTab={"Leaderboards"} />
        </div>
    )
}

export default LeaderBoard