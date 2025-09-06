import dayjs from "dayjs";
import type { BoundStateCreator } from "@/hooks/useBoundStore";
import type { DateString } from "@/utils/dateString";
import { toDateString } from "@/utils/dateString";
import { range, sum } from "@/utils/array-utils";

// 经验值，考虑总和，以及今日

type XpByDate = Record<DateString, number>   // 键值对

const xpAt = (xpByDate: XpByDate, date: dayjs.Dayjs): number => {
    return xpByDate[toDateString(date)] ?? 0
}

const addXp = (xpByDate: XpByDate, xp: number, date: dayjs.Dayjs): XpByDate => {
    return {
        ...xpByDate,
        [toDateString(date)]: xpAt(xpByDate, date) + xp
    }
}

const addXpToday = (xpByDate: XpByDate, xp: number): XpByDate => {
    return addXp(xpByDate, xp, dayjs())
}

export type XpSlice = {
    xpByDate: XpByDate;
    increaseXp: (by: number) => void;
    xpToday: () => number;
    xpThisWeek: () => number;
}

export const createXpSlice: BoundStateCreator<XpSlice> = (set, get) => ({
    xpByDate: {},
    increaseXp: (by: number) => set({xpByDate: addXpToday(get().xpByDate, by)}),
    xpToday: () => xpAt(get().xpByDate, dayjs()),
    xpThisWeek: () => {
        return sum(
            range(0, dayjs().day() + 1).map((daysBack) => xpAt(get().xpByDate, dayjs().add(-daysBack)))
        )
    }
})