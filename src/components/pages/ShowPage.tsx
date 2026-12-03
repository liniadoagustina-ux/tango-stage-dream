import { Trailer } from "@/components/Trailer";
import { ShowGallery } from "@/components/ShowGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { motion, useReducedMotion } from "framer-motion";
import { images } from "@/data/images";
import { characters, credits } from "@/data/show";
import { showCopyEs, showCopyFr, bookingLabel, type Lang } from "@/lib/i18n";
import showPoster from "@/assets/show-poster/la-muerte-del-angel.jpg";
const showLogoAsset = images["la-muerte-del-angel-137"];

export function ShowPage({ lang = "en" }: { lang?: Lang }) {
  const copy = lang === "fr" ? showCopyFr : lang === "es" ? showCopyEs : undefined;
  const pageCharacters = copy?.characters ?? characters;
  const pageCredits = copy?.credits ?? credits;
  const reducedMotion = useReducedMotion();
  return (
    <>
      <section className="relative w-full overflow-hidden vignette bg-background">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4 }}
          className="relative z-10"
        >
          <figure className="relative block w-full aspect-[16/9] overflow-hidden">
            {reducedMotion ? (
              <img
                src={showLogoAsset.url}
                width={showLogoAsset.width}
                height={showLogoAsset.height}
                alt="La Muerte del Ángel — Luizaga Brothers"
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <video
                autoPlay
                loop
                muted
                playsInline
                poster={showLogoAsset.url}
                aria-label="La Muerte del Ángel — Luizaga Brothers"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source src="/video/la-muerte-del-angel-loop.mp4" type="video/mp4" />
              </video>
            )}
            <div className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-t from-background via-background/30 to-transparent" />
            <figcaption className="relative px-6 pt-6 pb-10 md:absolute md:inset-x-0 md:bottom-0 md:p-10">
              <span className="block h-px w-16 bg-primary mb-4" />
              <h1 className="font-serif text-foreground leading-none text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-balance drop-shadow-lg">
                La Muerte del Ángel
              </h1>
              <p className="mt-3 text-base md:text-lg text-foreground/90">
                {copy?.line ?? "In Buenos Aires, death dances to the rhythm of tango."}
              </p>
            </figcaption>
          </figure>
        </motion.div>
      </section>

      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-xs md:max-w-sm mx-auto">
          <img
            width={1448}
            height={1086}
            loading="lazy"
            src={showPoster}
            alt="Tango — La Muerte del Ángel"
            className="w-full h-auto"
          />
        </div>
      </section>

      {copy && (
        <section className="section-y px-site bg-background surface-2">
          <div className="max-w-4xl mx-auto">
            <SectionHeading>{copy.workHeading}</SectionHeading>
            <p className="text-base md:text-lg text-foreground/90 leading-relaxed">{copy.work}</p>
          </div>
        </section>
      )}

      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-4xl mx-auto">
          <SectionHeading>{copy?.storyHeading ?? "The Story"}</SectionHeading>
          <div className="space-y-6 text-base md:text-lg text-foreground/90 leading-relaxed">
            {copy ? (
              copy.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <>
                <p>
                  Buenos Aires, the 1980s. Amanda and Gabino have a passionate love until Charon,
                  the mythical ferryman of the dead, enters the world of the living to claim
                  Amanda's soul.
                </p>
                <p>
                  As Gabino struggles with her absence, the community gathers around him. Music
                  gives voice to his sorrow, while Nocturna, a spiritual medium, helps him reach
                  Amanda's spirit.
                </p>
                <p>
                  Through memory, desire and the embrace of tango, their story explores the fragile
                  boundary between love, loss and the afterlife.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section-y px-site bg-background surface-2">
        <div className="max-w-6xl mx-auto">
          <SectionHeading>{copy?.charactersHeading ?? "Characters"}</SectionHeading>
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-x-5 md:gap-x-10 gap-y-8 md:gap-y-12">
            {pageCharacters.map((character) => (
              <div key={character.name} className="border-t border-primary/40 pt-5 min-w-0">
                <dt className="font-serif text-2xl md:text-3xl leading-tight text-foreground">
                  {character.name}
                </dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {character.performer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="trailer" className="section-y px-site bg-background surface-3 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <SectionHeading align="center">{copy?.trailerHeading ?? "Watch the Show"}</SectionHeading>
          <Trailer lang={lang} />
        </div>
      </section>

      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-6xl mx-auto">
          <SectionHeading>{copy?.galleryHeading ?? "Gallery"}</SectionHeading>
          <ShowGallery lang={lang} />
        </div>
      </section>

      <section className="section-y px-site bg-background surface-2">
        <div className="max-w-4xl mx-auto border-t border-primary/40 pt-8">
          <h2 className="font-serif text-gold text-3xl md:text-4xl mb-6">
            {copy?.creditsHeading ?? "Credits"}
          </h2>
          <dl className="space-y-3 text-base md:text-lg text-muted-foreground leading-relaxed">
            {pageCredits.map((credit) => (
              <div key={credit.role}>
                <dt className="inline text-foreground">
                  {credit.role}
                  {lang === "fr" ? "\u00a0: " : ": "}
                </dt>
                <dd className="inline">{credit.name}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 text-base md:text-lg text-muted-foreground">
            {lang === "fr" ? "Diffusion :" : `${bookingLabel[lang]}:`}{" "}
            <a
              href="mailto:luizagabros@gmail.com"
              className="text-foreground underline underline-offset-4 hover:text-foreground/80"
            >
              luizagabros@gmail.com
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
