'use client';
import Link from "next/link";
import { useLoginScreen, LoginScreen } from "@/app/LoginScreen";
import { Suspense } from "react";

const ClientButton = () => {
    const { LSState, setLSState } = useLoginScreen()

    return (
            <div>
                <p className="max-w-[600px] text-3xl text-center font-bold px-4 md:mb-12">
                    The free, fun, and effective way to learn a language!
                </p>
                <div className="mx-auto mt-4 flex w-fit flex-col items-center gap-3">
                    <Link
                    href={"/choose"}
                    className="w-full rounded-2xl border-b-4 border-green-700 bg-green-600 text-center px-8 py-3 font-bold uppercase transition hover:border-green-600 hover:bg-green-500 md:min-w-[320px]"
                    >
                    Get started
                    </Link>
                    <button
                    className="w-full rounded-2xl border-2 border-b-4 border-[#042c60] bg-[#235390] px-8 py-3 font-bold uppercase transition hover:bg-[#204b82] md:min-w-[320px]"
                    onClick={() => {setLSState("LOGIN")}}
                    >
                    I already have an account
                    </button>
                </div>
                <Suspense fallback={<div>Loading...</div>}>
                <LoginScreen
                    LoginScreenState={LSState}
                    setLoginScreenState={setLSState}
                />
                </Suspense>
          </div>
    )
}

export default ClientButton