import dayjs from "dayjs";
import type { BoundStateCreator } from "@/hooks/useBoundStore";

export type UserSlice = {
    name: string;
    username: string;
    avatarUrl: string;
    decoUrl: string;
    joinedAt: dayjs.Dayjs;
    loggedIn: boolean;
    setName: (name: string) => void;
    setUserName: (username: string) => void;
    setAvatarUrl: (avatarUrl: string) => void;
    setDecoUrl: (decoUrl: string) => void;
    logIn: () => void;
    logOut: () => void;
}

export const createUserSlice: BoundStateCreator<UserSlice> = (set) => ({
    name: "",
    username: "",
    avatarUrl: "",
    decoUrl: "",
    joinedAt: dayjs(),
    loggedIn: false,
    setName: (name: string) => set(() => ({ name })),
    setUserName: (username: string) => set(() => ({username})),
    setAvatarUrl: (avatarUrl: string) => set(() => ({avatarUrl})),
    setDecoUrl: (decoUrl: string) => set(() => ({decoUrl})),
    logIn: () => set(() => ({loggedIn: true})),
    logOut: () => set(() => ({loggedIn: false})),
})