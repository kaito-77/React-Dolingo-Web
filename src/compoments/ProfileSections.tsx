'use client'
import { useBoundStore } from "@/hooks/useBoundStore"
import { useState } from "react"
import Link from "next/link"
import { EmptyFireSvg, FireSvg, LightningProgressSvg, BronzeLeagueSvg, EmptyMedalSvg, SettingsGearSvg } from "./Svgs"

export const ProfileStatsSection = () => {
    const streak = useBoundStore((x) => x.streak)
    const totalXp = 125
    const league = "Bronze"
    const top3Finishes = 0

    return (
        <section>
            <h2 className="mb-5 text-2xl font-bold">
                Statistics
            </h2>

            <div className="grid grid-cols-2 gap-3">
                <div className="flex gap-2 rounded-2xl border-2 border-gray-200 p-2 md:gap-3 md:px-6 md:py-4">
                    {streak === 0 ? <EmptyFireSvg /> : <FireSvg />}
                    <div className="flex flex-col">
                        <span
                            className={["text-xl font-bold", streak === 0 ? "text-gray-400" : ""].join(" ")}
                        >
                            {streak}
                        </span>
                        <span className="text-sm text-gray-400 md:text-base">
                            Day streak
                        </span>
                    </div>
                </div>

                <div className="flex gap-2 rounded-2xl border-2 border-gray-200 p-2 md:gap-3 md:px-6 md:py-4">
                    <LightningProgressSvg size={35} />
                    <div className="flex flex-col">
                        <span className="text-xl font-bold">{totalXp}</span>
                        <span className="text-sm text-gray-400 md:text-base">Total XP</span>
                    </div>
                </div>
                <div className="flex gap-2 rounded-2xl border-2 border-gray-200 p-2 md:gap-3 md:px-6 md:py-4">
                    <BronzeLeagueSvg width={25} height={35} />
                    <div className="flex flex-col">
                        <span className="text-xl font-bold">{league}</span>
                        <span className="text-sm text-gray-400 md:text-base">
                            Current league
                        </span>
                    </div>
                </div>

                <div className="flex gap-2 rounded-2xl border-2 border-gray-200 p-2 md:gap-3 md:px-6 md:py-4">
                    {top3Finishes === 0 ? <EmptyMedalSvg /> : <EmptyMedalSvg />}
                    <div className="flex flex-col">
                        <span
                        className={[
                            "text-xl font-bold",
                            top3Finishes === 0 ? "text-gray-400" : "",
                        ].join(" ")}
                        >
                            {top3Finishes}
                        </span>
                        <span className="text-sm text-gray-400 md:text-base">
                            Top 3 finishes
                        </span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export const ProfileFriendsSection = () => {   // 关注，转换面板
    const [state, setState] = useState<"FOLLOWING" | "FOLLOWERS">("FOLLOWING")
    return (
        <section>
            <h2 className="mb-5 text-2xl font-bold">Friends</h2>
            <div className="rounded-2xl border-2 border-gray-200">
                <div className="flex">
                    <button
                        className={["flex w-1/2 items-center justify-center border-b-2 py-3 font-bold uppercase hover:border-blue-400 hover:text-blue-400",
                            state === "FOLLOWING" ? "border-blue-400 text-blue-400" : "border-gray-200 text-gray-400"
                        ].join(" ")}
                        onClick={() => setState("FOLLOWING")}
                    >
                        Following
                    </button>
                    <button
                        className={[
                        "flex w-1/2 items-center justify-center border-b-2 py-3 font-bold uppercase hover:border-blue-400 hover:text-blue-400",
                            state === "FOLLOWERS" ? "border-blue-400 text-blue-400" : "border-gray-200 text-gray-400",
                        ].join(" ")}
                        onClick={() => setState("FOLLOWERS")}
                    >
                        Followers
                    </button>
                </div>
                <div className="flex items-center justify-center py-10 text-center text-gray-500">
                    {state === "FOLLOWING" ? "Not following anyone yet" : "No followers yet"}
                </div>
            </div>
        </section>
    )
}

export const ProfileTopBar = () => {
  return (
    <div className="fixed left-0 right-0 top-0 flex h-16 items-center justify-between border-b-2 border-gray-200 bg-white px-5 text-xl font-bold text-gray-300 md:hidden">
      <div className="invisible" aria-hidden={true}>
        <SettingsGearSvg />
      </div>
      <span className="text-gray-400">Profile</span>
      <Link href="/settings/account">
        <SettingsGearSvg />
        <span className="sr-only">Settings</span>
      </Link>
    </div>
  );
};