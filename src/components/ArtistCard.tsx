import { Button } from "@/components/ui/button";
import type { PresentedArtist } from "@/data/artist-presentation";

import { mediaCopy, type Lang } from "@/lib/i18n";

export function ArtistCard({
  artist,
  onOpen,
  lang = "en",
  className,
}: {
  artist: PresentedArtist;
  onOpen: () => void;
  lang?: Lang;
  className?: string;
}) {
  return (
    <Button
      variant="ghost"
      onClick={onOpen}
      aria-label={`${mediaCopy[lang].biography} ${artist.name}`}
      className={`group relative flex h-full w-full flex-col items-stretch justify-start p-0 whitespace-normal text-left overflow-hidden bg-background hover:bg-background ${className ?? ""}`}
    >
      <div className="relative w-full overflow-hidden bg-background">
        <div
          className={`grid gap-1 ${(artist.portraits?.length ?? 1) > 1 ? "grid-cols-2" : "grid-cols-1"}`}
        >
          {(artist.portraits ?? [artist.image]).map((src, i) => (
            <img
              key={src}
              src={src}
              width={960}
              height={960}
              alt={i === 0 ? artist.name : ""}
              loading="lazy"
              decoding="async"
              className={`block w-full aspect-square object-cover ${artist.squarePortrait ? "object-center" : "object-[50%_22%]"}`}
            />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-primary opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-70 group-focus-visible:opacity-70" />
      </div>
      <div className="w-full pt-5 pb-6">
        <h3 className="font-serif font-semibold text-gold text-xl md:text-2xl leading-tight">
          {artist.name}
        </h3>
        <p className="mt-2 text-sm tracking-normal text-foreground/90 leading-relaxed">
          {artist.role}
        </p>
        {artist.responsibilities && (
          <p className="mt-1 text-sm tracking-normal text-muted-foreground leading-relaxed">
            {artist.responsibilities}
          </p>
        )}
      </div>
    </Button>
  );
}
