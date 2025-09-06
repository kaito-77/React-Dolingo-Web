import { GlobeSvg } from "@/compoments/Svgs";
import ClientButton from "@/compoments/ClientButton";
import LanguageHeader from "@/compoments/LanguageHeader";
import { LanguageCarousel } from "@/compoments/LanguageCarousel";
import { Suspense } from "react";

export default function Home() {
  return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#235390] text-white font-sans"
        style={{ backgroundImage: `url("/bg-snow.svg")` }}
      >
        <LanguageHeader />
        <div
          className="flex w-full flex-col items-center justify-center gap-3 px-4 py-16 md:flex-row md:gap-36"
        >
          <GlobeSvg className="h-fit w-7/12 md:w-[360px]" />
          <Suspense fallback={<div>Loading...</div>}>
          <ClientButton />
          </Suspense>
        </div>
        <LanguageCarousel />
      </main>
  );
}
