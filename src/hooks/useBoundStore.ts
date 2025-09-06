import type { StateCreator } from "zustand";
import {create} from "zustand"
import type { LanguageSlice } from "@/stores/createLanguageStore";
import { createLanguageSlice } from "@/stores/createLanguageStore";
import type { UserSlice } from "@/stores/createUserStore";
import { createUserSlice } from "@/stores/createUserStore";
import type { LessonSlice } from "@/stores/createLessonSlice";
import { createLessonSlice } from "@/stores/createLessonSlice";
import type { LingotSlice } from "@/stores/createLingotSlice";
import { createLingotSlice } from "@/stores/createLingotSlice";
import type { StreakSlice } from "@/stores/createStreakStore";
import { createStreakSlice } from "@/stores/createStreakStore";
import type { XpSlice } from "@/stores/createXpStore";
import { createXpSlice } from "@/stores/createXpStore";
import type { GoalXpSlice } from "@/stores/createGaolXpStore";
import { createGoalXpSlice } from "@/stores/createGaolXpStore";

type BoundState = LanguageSlice & UserSlice & LessonSlice & LingotSlice & StreakSlice & XpSlice & GoalXpSlice

export type BoundStateCreator<SliceState> = StateCreator<BoundState, [], [], SliceState>

export const useBoundStore = create<BoundState>((...args) => ({
    ...createLanguageSlice(...args),
    ...createUserSlice(...args),
    ...createLessonSlice(...args),
    ...createLingotSlice(...args),
    ...createStreakSlice(...args),
    ...createXpSlice(...args),
    ...createGoalXpSlice(...args)
}))