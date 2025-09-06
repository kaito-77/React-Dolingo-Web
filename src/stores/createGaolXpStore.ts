import type { BoundStateCreator } from "@/hooks/useBoundStore";

export type GaolXp = 1 | 10 | 20 | 30 | 50;

export type GoalXpSlice = {
    goalXp: GaolXp;
    setGoalXp: (newGoalXp: GaolXp) => void;
}

export const createGoalXpSlice: BoundStateCreator<GoalXpSlice> = (set) => ({
    goalXp: 10,
    setGoalXp: (newGoalXp: GaolXp) => set({goalXp: newGoalXp})
})