import Image from "next/image";
import type { Screenshot } from "@/lib/types";

export function ScreenshotFrame({ image, sizes, preload }: { image: Screenshot; sizes: string; preload?: boolean }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line-strong bg-[#111]">
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        sizes={sizes}
        quality={90}
        preload={preload}
        className="h-auto w-full opacity-[0.94] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.025] group-hover:opacity-100"
      />
    </div>
  );
}
