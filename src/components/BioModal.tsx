import { X } from "lucide-react";
import {
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogPortal,
  DialogOverlay,
} from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { mediaCopy, type Lang } from "@/lib/i18n";

export type BioModalArtist = {
  name: string;
  image: string;
  label?: string;
  bio: string[];
};

export function BioModal({
  artist,
  lang,
  onClose,
}: {
  artist: BioModalArtist | null;
  lang: Lang;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!artist} onOpenChange={(open) => !open && onClose()}>
      <DialogPortal>
        <DialogOverlay className="bg-background/85 backdrop-blur-xl" />
        <DialogPrimitive.Content className="fixed left-[50%] top-[50%] z-50 block w-[95vw] max-w-5xl max-h-[90vh] translate-x-[-50%] translate-y-[-50%] overflow-y-auto md:overflow-hidden border border-border/40 bg-background/95 p-0 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:rounded-sm">
          {artist && (
            <>
              <DialogTitle className="sr-only">{artist.name}</DialogTitle>
              <DialogDescription className="sr-only">{artist.label ?? ""}</DialogDescription>

              <div className="flex flex-col md:flex-row md:max-h-[90vh]">
                <div className="relative overflow-hidden bg-background md:w-[42%] md:shrink-0 md:min-h-[60vh] md:max-h-[90vh]">
                  <img
                    src={artist.image}
                    width={960}
                    height={960}
                    alt={artist.name}
                    className="block w-full aspect-[4/5] object-cover object-center md:absolute md:inset-0 md:h-full"
                  />
                </div>
                <div className="p-7 md:p-10 lg:p-12 md:flex-1 md:overflow-y-auto md:max-h-[90vh]">
                  <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
                    {artist.name}
                  </h2>
                  {artist.label && (
                    <p className="mt-2 text-sm uppercase tracking-[0.12em] text-gold">
                      {artist.label}
                    </p>
                  )}
                  <div className="mt-7 space-y-4 text-[15px] md:text-base text-foreground/90 leading-relaxed">
                    {artist.bio.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>

              <DialogPrimitive.Close
                aria-label={mediaCopy[lang].close}
                className="absolute right-4 top-4 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground size-10 shadow-lg ring-1 ring-primary/40 transition-all hover:scale-105 hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <X className="size-5" />
              </DialogPrimitive.Close>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
