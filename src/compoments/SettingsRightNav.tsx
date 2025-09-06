import Link from "next/link";
import React from "react";
import { useBoundStore } from "@/hooks/useBoundStore";

const useSettingsPages = () => {
  const loggedIn = useBoundStore((x) => x.loggedIn);
  return loggedIn
    ? ([
        { title: "Account", href: "/settings/account" },
        { title: "Edit Daily Goal", href: "/settings/coach" },
      ] as const)
    : ([
        { title: "Edit Daily Goal", href: "/settings/coach" },
      ] as const);
};

// 关注，类型推断
type SettingsTitle = ReturnType<typeof useSettingsPages>[number]["title"]

const SettingsRightNav = ({
    selectedTab,
}: {
    selectedTab: SettingsTitle
}) => {
    const settingsPages = useSettingsPages()
    return (
        <div className="hidden h-fit w-80 flex-col gap-1 rounded-2xl border-2 border-gray-200 p-5 lg:flex">
            {settingsPages.map(({title, href}) => {
                return (
                    <Link
                        key={title}
                        href={href}
                        className={["rounded-2xl p-4 font-bold hover:bg-gray-300", title === selectedTab ? "bg-gray-300" : ""].join(" ")}
                    >
                        {title}
                    </Link>
                )
            })}
        </div>
    )
}

export default SettingsRightNav