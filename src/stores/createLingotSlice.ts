import type { BoundStateCreator } from "@/hooks/useBoundStore";

export type LingotSlice = {     // lingots是什么？
    lingots: number;
    increaseLingots: (by: number) => void
}

export const createLingotSlice: BoundStateCreator<LingotSlice> = (set) => ({
    lingots: 0,
    increaseLingots: (by: number) => set(({lingots}) => ({
        lingots: lingots + by
    }))
})