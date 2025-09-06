'use client';
import { useState } from "react";
import Link from "next/link";
import { Flag } from "./Flag";
import { ChevronDownSvg } from "./Svgs";
import languages from "../utils/languages";

const LanguageDropDown = () => {
    const [LanguageShown, setLanguageShown] = useState(false)
    return (
        // hidden 类名可能是根据特定的设计需求和响应式布局而添加的，以控制在不同屏幕尺寸下元素的显示与隐藏。
        <div 
            className="relative items-center hidden cursor-pointer md:flex"    // 需要relative, 因为下面是absolute
            onMouseEnter={() => setLanguageShown(true)}
            onMouseLeave={() => setLanguageShown(false)}
            aria-haspopup={true}
            aria-expanded={LanguageShown}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if(e.key === "Enter" || e.key === " ")
                    setLanguageShown((isShown) => !isShown)
            }}
        >
            <span className="text-md uppercase">Site language: English</span>{" "}
            <ChevronDownSvg />
            {LanguageShown && (
                // top: 100%; 是指定元素相对于其包含块（通常是最近的定位祖先元素）顶部的偏移量
                // .top-full 这个类通常用于将一个元素定位到其包含块的底部
                <ul
                    className="absolute right-0 top-full grid w-[500px] grid-cols-2 rounded-2xl border-2 border-gray-200
                    bg-white p-6 font-light text-gray-600"
                >
                   {languages.map((language) => {
                    return (
                        <li key={language.code}>
                            <Link
                                href={`https://${language.code}.duolingo.com`}
                                tabIndex={0}
                                className="flex items-center gap-3 whitespace-nowrap rounded-xl p-3 hover:bg-gray-300"
                            >
                                <Flag language={language} width={24}/>
                                {language.nativeName}
                            </Link>
                        </li>
                    )
                   })} 
                </ul>
            )}
        </div>
    )
}

export default LanguageDropDown