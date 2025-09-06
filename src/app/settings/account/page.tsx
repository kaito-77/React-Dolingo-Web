'use client'
import { useState, useCallback } from "react";
import Image from "next/image";
import SettingsRightNav from "@/compoments/SettingsRightNav";
import LeftBar from "@/compoments/LeftBar";
import { TopBar } from "@/compoments/TopBar";
import BottomBar from "@/compoments/BottomBar";
import { useBoundStore } from "@/hooks/useBoundStore";
import { avatarsData } from "@/utils/avatars";
import AvatarList from "@/compoments/AvatarList";
import { decorationsData } from "@/utils/decorations";
import type { Avatar } from "@/compoments/AvatarList";

// 推导 avatarsData 的类型
// export type AvatarsDataType = typeof avatarsData[number];

const Account = () => {

    const findNameByFile = useCallback((avatars: readonly Avatar[], targetFile: string): string => {
      const found = avatars.find(avatar => avatar.file === targetFile);
      return found?.name ?? ""; // 使用可选链操作符避免空值错误
    }, [])

    // 这种设置的场合，boundstate主要起一个检查和最后修改的作用，以免出问题
    const name = useBoundStore((x) => x.name);
    const setName = useBoundStore((x) => x.setName);
    const userAvatar = useBoundStore((x) => x.avatarUrl)
    const userDeco = useBoundStore((x) => x.decoUrl)
    const setUserAvatar = useBoundStore((x) => x.setAvatarUrl)
    const setUserDeco = useBoundStore((x) => x.setDecoUrl)

    const [localName, setLocalName] = useState(name);

    const username = useBoundStore((x) => x.username);
    const setUsername = useBoundStore((x) => x.setUserName);
    const [localUsername, setLocalUsername] = useState(username);

    const [avatarName, setAvatarName] = useState(findNameByFile(avatarsData, userAvatar))
    const [avatarUrl, setAvatarUrl] = useState(userAvatar)

    const [decoName, setDecoName] = useState(findNameByFile(decorationsData, userDeco))
    const [decoUrl, setDecoUrl] = useState(userDeco)

    const accountOptions = [
        { title: "Name", value: localName, setValue: setLocalName },
        { title: "Username", value: localUsername, setValue: setLocalUsername },
    ];

    return (
    <div className="bg-white font-sans text-black min-h-screen">
      <TopBar />
      <LeftBar selectedTab={null} />
      <div className="mx-auto flex flex-col gap-5 px-4 py-20 sm:py-10 md:pl-28 lg:pl-72">
        <div className="mx-auto flex w-full max-w-xl items-center justify-between lg:max-w-4xl">
          <h1 className="text-lg font-bold text-gray-800 sm:text-2xl">
            Account
          </h1>
          <button
            className="rounded-2xl border-b-4 border-green-600 bg-green-500 px-5 py-3 font-bold uppercase text-white transition hover:brightness-110 disabled:border-b-0 disabled:bg-gray-200 disabled:text-gray-400 disabled:hover:brightness-100"
            onClick={() => {
              setName(localName);
              setUsername(localUsername);
              setUserAvatar(avatarUrl)
              setUserDeco(decoUrl)
            }}
            disabled={name === localName && username === localUsername && userAvatar === avatarUrl && userDeco === decoUrl}
          >
            Save changes
          </button>
        </div>
        <div className="flex justify-center gap-12">
          {/* 仅用户名 */}
          <div className="flex w-full max-w-xl flex-col gap-8">
            {/* 头像框 */}
            <div className="bg-gray-700 p-[6px] rounded-full w-[120px] h-[120px] select-none self-center flex items-center relative">
                <div className="flex items-center justify-center rounded-full w-[108px] h-[108px] overflow-hidden">
                    <Image 
                        src={ avatarUrl || `/avatars/icon.svg`}
                        alt=""
                        draggable={false}
                        width={98}
                        height={98}
                        className={
                            "rounded-full"
                        }
                    />
                    {decoUrl && (
                      <Image
                        src={decoUrl}
                        alt=""
                        width={120}
                        height={120}
                        className="top-0 left-0 absolute"   
                        draggable={false}
                        unoptimized
                      />
                    )}
                </div>
            </div>
            <div className="flex flex-col gap-4">
            {accountOptions.map(({ title, value, setValue }) => {
              return (
                <div
                  key={title}
                  className="flex flex-col items-stretch justify-between gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-10 sm:pl-5"
                >
                  <div className="font-bold sm:w-1/6">{title}</div>
                  <input
                    className="grow rounded-2xl border-2 border-gray-200 p-4 py-2"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                  />
                </div>
              );
            })}
            </div>
            <div className="flex flex-col gap-8 mt-1 py-1">
              <AvatarList
                avatarName={avatarName}
                avatarsData={avatarsData}
                setAvatarName={setAvatarName}
                setAvatarUrl={setAvatarUrl}
              />
            </div>
            <div className="flex flex-col gap-8 mt-1 py-1">
              <AvatarList
                avatarName={decoName}
                avatarsData={decorationsData}
                setAvatarName={setDecoName}
                setAvatarUrl={setDecoUrl}
              />
            </div>
          </div>
          <SettingsRightNav selectedTab="Account" />
        </div>
      </div>
      <BottomBar selectedTab={null} />
    </div>
  )
}

export default Account