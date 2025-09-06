'use client'
import { FacebookLogoSvg, GoogleLogoSvg, CloseSvg } from "@/compoments/Svgs";
import { useRouter, useSearchParams } from "next/navigation";
import { useBoundStore } from "@/hooks/useBoundStore";
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";


export type LoginScreenState = "HIDDEN" | "LOGIN" | "SIGNUP";

export const useLoginScreen = () => {      // 自定义hook，用于初始化、控制查询状态
    const loggedIn = useBoundStore((state) => state.loggedIn)
    const team = useSearchParams();
    const queryState: LoginScreenState = (() => {
        if(loggedIn)
            return "HIDDEN"
        
        if("login" in team)
            return "LOGIN"
        if("sign-up" in team)
            return "SIGNUP"
        return "HIDDEN"
    })()

    const [LSState, setLSState] = useState(queryState)
    useEffect(() => {
        return setLSState(queryState)
    },[queryState])
    return {LSState, setLSState}
}

export const LoginScreen = ({LoginScreenState, setLoginScreenState}: {
    LoginScreenState: LoginScreenState;
    setLoginScreenState: React.Dispatch<React.SetStateAction<LoginScreenState>>;
}) => {
    const router = useRouter()
    const loggedIn = useBoundStore((x) => x.loggedIn)
    const logIn = useBoundStore((x) => x.logIn)
    const setUsername = useBoundStore((x) => x.setUserName)
    const setName = useBoundStore((x) => x.setName)

    // const [ageTooltipShown, setAgeTooltipShown] = useState(false)
    const nameInputRef = useRef<null | HTMLInputElement>(null)

    useEffect(() => {
        if(LoginScreenState !== "HIDDEN" && loggedIn) {
            setLoginScreenState("HIDDEN")
        }
    }, [LoginScreenState, loggedIn, setLoginScreenState])

    const loginAndSetUserProperties = () => {
        const name = nameInputRef.current?.value.trim() || Math.random().toString().slice(2)
        const username = name.replace(/ +/g, "-")
        setUsername(username)
        setName(name)
        logIn()
        void router.push("/learn")      // void 关键字用于评估一个表达式并返回 undefined
    }

    return (
        <article
            className={[                                    // js 是这样写进className的
                "fixed inset-0 z-30 flex flex-col bg-white p-7 transition duration-300",
                LoginScreenState === "HIDDEN" ?
                    "pointer-events-none opacity-0" : "opacity-100"
            ].join(" ")}
            aria-hidden={!LoginScreenState}
        >

            <header className="flex flex-row-reverse justify-between sm:flex-row">
               <button
                    className="flex text-gray-400"
                    onClick={() => setLoginScreenState("HIDDEN")}
               >
                    <CloseSvg />
                    <span className="sr-only">Close</span> 
               </button>
               <button
                    className="hidden rounded-2xl border-2 border-b-4 border-gray-200 px-4 py-3 text-sm font-bold uppercase text-blue-400 
                    transition hover:bg-gray-50 hover:brightness-90 sm:block"
                    onClick={() => setLoginScreenState((x) => (x === "LOGIN" ? "SIGNUP" : "LOGIN"))}
               >
                    {LoginScreenState === "LOGIN" ? "Sign up" : "Login"}
               </button>
            </header>

            <div className="flex grow items-center justify-center">
                <div className="flex w-full flex-col gap-5 sm:w-96">
                    
                    <h2 className="text-center text-2xl font-bold text-gray-800">
                        {LoginScreenState === "LOGIN" ? "Log in" : "Create your profile"}
                    </h2>
                    
                    <div className="flex flex-col gap-2 text-black">
                        <input
                            className="grow rounded-2xl border-2 border-gray-200 bg-gray-50 px-4 py-3"
                            placeholder={
                                LoginScreenState === "LOGIN"
                                ? "Email or username (optional)"
                                : "Email (optional)"
                            }
                        />
                        <div
                            className="relative flex grow"
                        >
                            <input 
                                className="grow rounded-2xl border-2 border-gray-200 bg-gray-50 px-4 py-3"
                                placeholder="Password (optional)"
                                // type="password"
                            />
                            {
                                LoginScreenState === "LOGIN" && (
                                    <div className="absolute bottom-0 right-0 top-0 flex items-center justify-center pr-5">
                                        <Link
                                            className="font-bold uppercase text-gray-400 hover:brightness-75"
                                            href="/forgot-password"
                                        >
                                            Forgot?
                                        </Link>
                                    </div>
                                )
                            }
                        </div>
                    </div>

                    <button
                        className="rounded-2xl border-b-4 border-blue-500 bg-blue-400 py-3 font-bold uppercase text-white transition hover:brightness-110"
                        onClick={loginAndSetUserProperties}
                    >
                        {LoginScreenState === "LOGIN" ? "Log in" : "Create account"}
                    </button>

                    <div className="flex tiems-center gap-2">
                            <div className="h-[2px] grow bg-gray-300"></div>
                            <div className="font-bold uppercase text-gray-400">or</div>
                            <div className="h-[2px] grow bg-gray-300"></div>
                    </div>

                    <div className="flex gap-5">
                            <button className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-gray-200 py-3 font-bold
                            text-blue-900 transition hover:bg-gray-50 hover:brightness-90"
                                onClick={loginAndSetUserProperties}    
                            >
                                <FacebookLogoSvg className="h-5 w-5" />
                                Facebook
                            </button>
                            <button className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-gray-200 py-3 font-bold
                            text-blue-900 transition hover:bg-gray-50 hover:brightness-90"
                                onClick={loginAndSetUserProperties}    // 用假的模拟一下
                            >
                                <GoogleLogoSvg className="h-5 w-5" />
                                Google
                            </button>
                    </div>
                    <p className="text-center text-xs leading-5 text-gray-400">
                        By signing in to Duolingo, you agree to our {" "}
                        <Link
                            className="font-bold"
                            href="https://www.duolingo.com/terms?wantsPlainInfo=1"
                        >
                            Terms
                        </Link>
                        {" "}and{" "}
                        <Link
                            className="font-bold"
                            href="https://www.duolingo.com/privacy?wantsPlainInfo=1"
                        >
                            Privacy Policy
                        </Link>
                        .
                    </p>
                    <p className="text-center text-xs leading-5 text-gray-400">
                        This site is protected by reCAPTCHA Enterprise and the Google{" "}
                        <Link
                            className="font-bold"
                            href="https://policies.google.com/privacy"
                        >
                            Privacy Policy
                        </Link>
                        {" "}and{" "}
                        <Link
                            className="font-bold"
                            href="https://policies.google.com/terms"
                        >
                            Terms of Service
                        </Link>{" "}
                        apply.
                    </p>
                    <p className="block text-center sm:hidden">
                        <span className="text-sm font-bold text-gray-700">
                            {LoginScreenState === "LOGIN"
                                ? "Don't have an account?"
                                : "Have an account?"}
                        </span>{" "}
                        <button
                            className="text-sm font-bold uppercase text-blue-400"
                            onClick={() =>
                                setLoginScreenState((x) => (x === "LOGIN" ? "SIGNUP" : "LOGIN"))
                            }
                        >
                            {LoginScreenState === "LOGIN" ? "sign up" : "log in"}
                        </button>
                    </p>
                </div>
            </div>

        </article>
    )

}

// const LoginWrapper = () => {
//     const { LSState, setLSState } = useLoginScreen()

//     return (
//         <LoginScreen
//             LoginScreenState={LSState}
//             setLoginScreenState={setLSState}
//         />
//     )
// }

// export default LoginWrapper