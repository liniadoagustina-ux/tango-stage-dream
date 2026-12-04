import { useEffect, useRef, useState } from "react";
import { Trailer } from "@/components/Trailer";
import { ShowGallery } from "@/components/ShowGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { useReducedMotion } from "framer-motion";
import { images } from "@/data/images";
import { characters, credits } from "@/data/show";
import { showCopyEs, showCopyFr, bookingLabel, type Lang } from "@/lib/i18n";
import showPoster from "@/assets/show-poster/la-muerte-del-angel.jpg";

const showLogoAsset = images["la-muerte-del-angel-137"];
const block1Image = images["stage-2"];
const block2Image = images["stage-3"];

const heroParagraphsEn = [
  "Buenos Aires, the 1980s. Amanda and Gabino have a passionate love until Charon, the mythical ferryman of the dead, enters the world of the living to claim Amanda's soul.",
  "As Gabino struggles with her absence, the community gathers around him. Music gives voice to his sorrow, while Nocturna, a spiritual medium, helps him reach Amanda's spirit.",
  "Through memory, desire and the embrace of tango, their story explores the fragile boundary between love, loss and the afterlife.",
];
const proposalHeadingEn = "One Shared Language";
const proposalTextEn =
  "Narrated through the expressive language of Argentine tango, enriched by elements of folklore and aerial dance on straps, hoop and harness, Tango — La Muerte del Ángel reimagines the myth of Charon, the ferryman of the underworld, through Argentine culture. A dance-theatre production that unites myth, movement and emotion, with a live orchestra on stage.";
const block1CaptionEn = "Act I — The beauty of life";
const block2CaptionEn =
  "Bandoneon, piano, violin, double bass, drums and voice: the orchestra on stage.";

export function ShowPage({ lang = "en" }: { lang?: Lang }) {
  const copy = lang === "fr" ? showCopyFr : lang === "es" ? showCopyEs : undefined;
  const pageCharacters = copy?.characters ?? characters;
  const pageCredits = copy?.credits ?? credits;
  const heroParagraphs = copy?.story ?? heroParagraphsEn;
  const reducedMotion = useReducedMotion();
  const [barVisible, setBarVisible] = useState(true);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkSentinel = () => {
      const el = sentinelRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      setBarVisible(top > window.innerHeight);
    };
    checkSentinel();
    window.addEventListener("scroll", checkSentinel, { passive: true });
    window.addEventListener("resize", checkSentinel);
    return () => {
      window.removeEventListener("scroll", checkSentinel);
      window.removeEventListener("resize", checkSentinel);
    };
  }, []);

  return (
    <div className="relative">
      {/* Portada */}
      <section className="relative h-screen w-full overflow-hidden vignette bg-background">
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
            preload="auto"
            aria-label="La Muerte del Ángel — Luizaga Brothers"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/video/la-muerte-del-angel-loop.mp4" type="video/mp4" />
          </video>
        )}
      </section>

      {/* Bloque 1 — texto izq. / foto der. */}
      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[45%_55%] gap-10 lg:gap-16 items-start">
          <div>
            <h1 className="font-serif uppercase text-primary text-[40px] leading-[1.05] lg:text-[48px] 2xl:text-[64px]">
              {copy?.heroTitle ?? "Welcome to the Underworld"}
            </h1>
            <p className="mt-6 text-primary text-lg lg:text-[22px]">
              {copy?.heroTagline ??
                "The myth of Charon, told through tango, folklore, aerial dance and a live band."}
            </p>
            <div className="mt-8 space-y-6 max-w-[620px] text-base lg:text-xl leading-relaxed text-foreground/90">
              {heroParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <figure className="order-first lg:order-last">
            <img
              src={block1Image.url}
              width={block1Image.width}
              height={block1Image.height}
              loading="lazy"
              alt={copy?.block1Caption ?? block1CaptionEn}
              className="w-full h-auto aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 text-sm text-foreground/70">
              {copy?.block1Caption ?? block1CaptionEn}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Bloque 2 — foto izq. / texto der. (alternado) */}
      <section className="section-y px-site bg-background surface-2">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-start">
          <figure className="order-first">
            <img
              src={block2Image.url}
              width={block2Image.width}
              height={block2Image.height}
              loading="lazy"
              alt={copy?.block2Caption ?? block2CaptionEn}
              className="w-full h-auto aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 text-sm text-foreground/70">
              {copy?.block2Caption ?? block2CaptionEn}
            </figcaption>
          </figure>
          <div>
            <h2 className="font-serif uppercase text-primary text-[32px] leading-[1.05] lg:text-[40px] 2xl:text-[56px]">
              {copy?.proposalHeading ?? proposalHeadingEn}
            </h2>
            <p className="mt-6 max-w-[620px] text-base lg:text-xl leading-relaxed text-foreground/90">
              {copy?.proposalText ?? proposalTextEn}
            </p>
          </div>
        </div>
      </section>

      <section className="section-y px-site bg-background surface-1">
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

      <section className="section-y px-site bg-background surface-2">
        <div className="max-w-6xl mx-auto">
          <SectionHeading>{copy?.galleryHeading ?? "Gallery"}</SectionHeading>
          <ShowGallery lang={lang} />
        </div>
      </section>

      <section id="trailer" className="section-y px-site bg-background surface-3 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <SectionHeading align="center">{copy?.trailerHeading ?? "Preview"}</SectionHeading>
          <Trailer lang={lang} />
        </div>
      </section>

      <section className="section-y px-site bg-background surface-1 pb-40 md:pb-32">
        <div className="max-w-4xl mx-auto border-t border-primary/40 pt-8">
          <h2 className="font-serif uppercase text-gold text-3xl md:text-4xl mb-6">
            {copy?.creditsHeading ?? "Credits"}
          </h2>
          <dl className="space-y-3 text-base md:text-lg text-muted-foreground leading-relaxed">
            {pageCredits.map((credit) => (
              <div key={credit.role}>
                <dt className="inline text-foreground">
                  {credit.role}
                  {lang === "fr" ? " : " : ": "}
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

      <div ref={sentinelRef} aria-hidden className="h-px" />

      {/* Barra fija */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 bg-[#1C1C1C] transition-transform duration-300 md:flex md:items-center md:gap-6 p-4 md:p-5 ${barVisible ? "" : "translate-y-full"}`}
      >
        <div className="flex items-center gap-4 md:gap-6 md:flex-1 min-w-0">
          <img
            src={showPoster}
            width={150}
            height={150}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-[56px] w-[56px] md:h-[72px] md:w-[72px] object-contain flex-shrink-0"
          />
          <div className="min-w-0">
            <p className="font-serif uppercase text-primary text-base md:text-xl leading-tight">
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
    </div>
  );
}
