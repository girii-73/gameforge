import Link from "next/link";
import { IsometricVoxelBlock } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[100svh] w-full flex-col items-center justify-center bg-[#090C16] px-4 py-16 text-center text-[#F4F7FF]">
      <div className="pixel-panel max-w-lg p-8 bg-[#151B2E]">
        <div className="mb-6 flex justify-center">
          <IsometricVoxelBlock
            size={64}
            topColor="#4AEDD9"
            leftColor="#1EA697"
            rightColor="#0E1220"
            className="animate-voxel-bob"
          />
        </div>

        <span className="inline-block border-2 border-[#090C16] bg-[#C0392B] px-3 py-1 font-display-pixel text-[10px] text-[#FFFFFF]">
          {eventContent.notFound.code}
        </span>

        <h1 className="mt-5 font-display-pixel text-[clamp(1.1rem,4vw,1.6rem)] leading-relaxed text-[#FCDB05]">
          {eventContent.notFound.heading}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[#B8C3DC]">
          {eventContent.notFound.subtext}
        </p>

        <div className="mt-7">
          <Link href="/" className="pixel-btn pixel-btn-grass px-6 py-3 text-sm">
            {eventContent.notFound.ctaLabel}
          </Link>
        </div>
      </div>
    </main>
  );
}
