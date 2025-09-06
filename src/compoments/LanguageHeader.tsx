import Link from "next/link";
import LanguageDropDown from './LanguageDropDown'

const LanguageHeader = () => {
    return (
        <header className="fixed left-0 right-0 top-0 mx-auto flex min-h-[70px] max-w-5xl items-center justify-between bg-[#235390]
            font-bold text-white">
            <Link href={"/"} className="text-4xl">
                duolingo
            </Link>
            <LanguageDropDown />
        </header>
    )
}

export default LanguageHeader