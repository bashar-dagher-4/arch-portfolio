import Image from "next/image";
import type { Media } from "@/domain/project";

const ratio = { cover: "aspect-16/10", contain: "aspect-4/3" } as const;

/** Photographs are cropped to fill; drawings are never cropped. */
export function MediaFrame({ media, priority = false }: { media: Media; priority?: boolean }) {
  return (
    <div className={`relative w-full overflow-hidden ${ratio[media.fit]} ${media.fit === "cover" ? "bg-placeholder" : "border border-rule"}`}>
      {media.src ? (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          unoptimized
          priority={priority}
          className={media.fit === "cover" ? "object-cover" : "object-contain"}
        />
      ) : (
        <svg role="img" aria-label={media.alt} viewBox="0 0 400 250" className="h-full w-full fill-none stroke-muted">
          {media.fit === "cover" ? (
            <path d="M20 210H380M60 210V110H170V210M170 210V70H300V210M80 135H105V160H80zM125 135H150V160H125zM195 95H220V125H195zM250 95H275V125H250zM195 150H220V180H195zM220 40a14 14 0 1 0 .1 0M330 210V180M330 180a18 18 0 1 1 .1 0" />
          ) : (
            <path strokeWidth="3" d="M60 40H340V210H230M190 210H60V40M180 40V90M180 125V210M60 130H105M145 130H180M180 140H340M145 130a40 40 0 0 0 35 39M60 232H340M60 226V238M340 226V238" />
          )}
        </svg>
      )}
    </div>
  );
}
