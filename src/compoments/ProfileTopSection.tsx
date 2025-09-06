'use client'
import { useRouter } from "next/navigation";
import { useBoundStore } from "@/hooks/useBoundStore";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Flag } from "./Flag";
import { ProfileTimeJoinedSvg, ProfileFriendsSvg, EditPencilSvg } from "./Svgs";

const ProfileTopSection = () => {
    const router = useRouter()
    const loggedIn = useBoundStore((x) => x.loggedIn)
    const name = useBoundStore((x) => x.name)
    const username = useBoundStore((x) => x.username)
    const joinedAt =  useBoundStore((x) => x.joinedAt).format("MMMM YYYY")
    const avatarUrl = useBoundStore((x) => x.avatarUrl)
    const decoUrl = useBoundStore((x) => x.decoUrl)
    const followingCount = 0
    const followersCount = 0
    const language = useBoundStore((x) => x.language)

    useEffect(() => {
        if(!loggedIn)
            void router.push("/")
    }, [loggedIn, router])

    return (
        <section className="flex flex-col border-b-2 border-gray-200 pb-8 sm:flex-row-reverse md:flex-row md:gap-8">
            <div className="flex h-24 w-24 p-4 items-center justify-center self-center rounded-full border-2 border-dashed border-gray-400 text-3xl font-bold text-gray-400 relative md:h-44 md:w-44 md:text-7xl">
                {/* 头像在这里改！ */}
                    <div className="flex items-center justify-center rounded-full h-16 w-16 overflow-hidden md:h-36 md:w-36">
                        
                        <Image 
                            src={ avatarUrl || `/avatars/icon.svg`}
                            alt=""
                            draggable={false}
                            width={98}
                            height={98}
                            className={
                                "rounded-full w-16 h-16 md:w-36 md:h-36"
                            }
                        />
                        {decoUrl && (
                            <Image
                            src={decoUrl}
                            alt=""
                            fill
                            className="top-0 left-0 absolute"   
                            draggable={false}
                            unoptimized
                            />
                        )}
                    </div>
            </div>
            <div className="flex grow flex-col justify-between gap-3 items-center sm:items-start">
                <div className="flex flex-col gap-2">
                    <div>
                        <h1 className="text-2xl font-bold">{name}</h1>
                        <div className="text-sm text-gray-400">{username}</div>
                    </div>
                    <div className="flex items-center gap-3">
                        <ProfileTimeJoinedSvg />
                        <span className="text-gray-500">{`Joined ${joinedAt}`}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <ProfileFriendsSvg />
                        <span className="text-gray-500">{`${followingCount} Following / ${followersCount} Followers`}</span>
                    </div>
                </div>

                <Flag language={language} width={40} />
            </div>
            <Link
                href="/settings/account"
                className="hidden items-center gap-2 self-start rounded-2xl border-b-4 border-blue-500 bg-blue-400 px-5 py-3 font-bold uppercase text-white transition hover:brightness-110 md:flex"
            >
                <EditPencilSvg />
                Edit profile
            </Link>
        </section>
    )
}

export default ProfileTopSection