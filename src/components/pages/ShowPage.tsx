import { Trailer } from "@/components/Trailer";
import { ShowGallery } from "@/components/ShowGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { characters, credits } from "@/data/show";
import { showCopyEs, showCopyFr, bookingLabel, type Lang } from "@/lib/i18n";
import showPoster from "@/assets/show-poster/la-muerte-del-angel.jpg";

const heroParagraphsEn = [
  "Buenos Aires, the 1980s. Amanda and Gabino have a passionate love until Charon, the mythical ferryman of the dead, enters the world of the living to claim Amanda's soul.",
  "As Gabino struggles with her absence, the community gathers around him. Music gives voice to his sorrow, while Nocturna, a spiritual medium, helps him reach Amanda's spirit.",
];

export function ShowPage({ lang = "en" }: { lang?: Lang }) {
  const copy = lang === "fr" ? showCopyFr : lang === "es" ? showCopyEs : undefined;
  const pageCharacters = copy?.characters ?? characters;
  const pageCredits = copy?.credits ?? credits;
  const heroParagraphs = copy?.story.slice(0, 2) ?? heroParagraphsEn;
  return (
    <>
      <section className="relative bg-black">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%]">
          <div className="order-2 lg:order-1 px-6 py-10 lg:pl-[160px] lg:pt-[120px] lg:pb-[220px]">
            <h1 className="font-cinzel uppercase text-primary text-[44px] leading-[1] break-words [hyphens:auto] lg:text-[38px] 2xl:text-[64px]">
              {copy?.heroTitle ?? "Welcome to the Underworld"}
            </h1>
            <p className="mt-6 text-primary text-xl lg:text-[28px]">
              {copy?.heroTagline ??
                "The myth of Charon, told through tango, folklore, aerial dance and a live band."}
            </p>
            <div className="mt-8 space-y-6 max-w-[620px] text-[#F2EDE4] text-base lg:text-xl leading-relaxed">
              {heroParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <img
              src={showPoster}
              width={1448}
              height={1086}
              alt="Tango — La Muerte del Ángel"
              fetchPriority="high"
              className="block w-full h-auto"
            />
          </div>
        </div>

        <div className="relative md:flex md:items-center md:gap-6 lg:absolute lg:inset-x-[80px] xl:inset-x-[240px] lg:bottom-0 bg-[#1C1C1C] p-4 md:p-5">
          <div className="flex items-center gap-4 md:gap-6 md:flex-1 min-w-0">
            <img
              src={showPoster}
              width={150}
              height={150}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-[90px] w-[90px] md:h-[150px] md:w-[150px] object-contain flex-shrink-0"
            />
            <div className="min-w-0">
              <p className="font-cinzel uppercase text-primary text-base sm:text-lg md:text-2xl leading-tight">
                La Muerte del Ángel
              </p>
              <span className="mt-2 inline-block bg-amber-400 text-black text-xs uppercase tracking-wide px-3 py-1 rounded-sm">
                {copy?.availabilityLabel ?? "Available for touring"}
              </span>
            </div>
          </div>
          <a
            href="mailto:luizagabros@gmail.com"
            className="mt-4 md:mt-0 flex items-center justify-center rounded-full bg-[#F2E6C4] text-black text-sm uppercase tracking-wide px-8 min-h-[48px] w-full md:w-auto md:min-h-0 md:py-3"
          >
            {copy?.datesCta ?? "Enquire about dates"}
          </a>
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
