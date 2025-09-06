import { fakeUsers } from "@/utils/fakeUsers";
import { useBoundStore } from "./useBoundStore";

export const useLeaderBoardUsers = () => {
    const xpThisWeek = useBoundStore((x) => x.xpThisWeek())
    const name = useBoundStore((x) => x.name)
    const userInfo = {
        name,
        xp: xpThisWeek,
        isCurrentUser: true
    } as const;

    return [...fakeUsers, userInfo].sort((a, b) => b.xp - a.xp)
}

export const useLeaderBoardRank = () => {
    const leaderBoardUsers = useLeaderBoardUsers()
    const index = leaderBoardUsers.findIndex((user) => user.isCurrentUser)
    return index === -1 ? null : index + 1
}