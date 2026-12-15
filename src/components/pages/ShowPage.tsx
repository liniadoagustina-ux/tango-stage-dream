import { useEffect, useRef, useState } from "react";
import { Trailer } from "@/components/Trailer";
import { ShowGallery } from "@/components/ShowGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { CastRow } from "@/components/CastRow";
import { BioModal } from "@/components/BioModal";
import { useReducedMotion } from "framer-motion";
import { images } from "@/data/images";
import { credits } from "@/data/show";
import { artists } from "@/data/artists";
import {
  showCopyEs,
  showCopyFr,
  bookingLabel,
  artistBiographiesEs,
  artistBiographiesFr,
  type Lang,
} from "@/lib/i18n";
import showPoster from "@/assets/show-poster/la-muerte-del-angel.jpg";
import maiaRoldanDossierPortrait from "@/assets/cast-portraits/maia-roldan-dossier.jpg";
import nelsonLeivaDossierPortrait from "@/assets/cast-portraits/nelson-leiva-dossier.jpg";
import matiasRubinoPortrait from "@/assets/cast-portraits/matias-rubino.jpg";
import robertoMinondiPortrait from "@/assets/cast-portraits/roberto-minondi.jpg";
import sergioMilmanPortrait from "@/assets/cast-portraits/sergio-milman.jpg";
import luizaAnastasioPortrait from "@/assets/cast-portraits/luiza-anastasio.jpg";
import patricioCotellaPortrait from "@/assets/cast-portraits/patricio-cotella.jpg";

const showLogoAsset = images["la-muerte-del-angel-137"];
const block1Image = images["stage-2"];
const block2Image = images["stage-3"];
const HERO_VIDEO_VERSION = "8";

const heroParagraphsEn = [
  "Buenos Aires, the 1980s. Amanda and Gabino have a passionate love until Charon, the mythical ferryman of the dead, enters the world of the living to claim Amanda's soul.",
  "As Gabino struggles with her absence, the community gathers around him. Music gives voice to his sorrow, while Nocturna, a spiritual medium, helps him reach Amanda's spirit.",
  "Through memory, desire and the embrace of tango, their story explores the fragile boundary between love, loss and the afterlife.",
];
const proposalHeadingEn = "One Shared Language";
const proposalTextEn =
  "Narrated through the expressive language of Argentine tango, enriched by elements of folklore and aerial dance on straps, hoop and harness, Tango — La Muerte del Ángel reimagines the myth of Charon, the ferryman of the underworld, through Argentine culture. A dance-theatre production that unites myth, movement and emotion, with a live orchestra on stage.";
const block1Alt = {
  en: "Dancers embracing on stage during Act I",
  es: "Bailarines abrazados en escena durante el Acto I",
  fr: "Danseurs enlacés sur scène pendant l'Acte I",
};
const block2Alt = {
  en: "The live orchestra performing on stage",
  es: "La orquesta en vivo sobre el escenario",
  fr: "L'orchestre en direct sur scène",
};

// "The Cast" section: two columns of five members each. Order matches
// the castTexts arrays in showCopyEs/showCopyFr — keep them in sync if this changes.
const castColumnsEn = [
  [
    { slug: "leonardo-luizaga", character: "Gabino" },
    { slug: "edgar-luizaga", character: "Charon" },
    { slug: "nelson-leiva", character: "Osvaldo", portraitOverride: nelsonLeivaDossierPortrait },
    { slug: "heber-mallorquin", character: "Charro" },
    { slug: "fabrizio-munoz", character: "Niño Bien" },
  ],
  [
    { slug: "maia-roldan", character: "Amanda", portraitOverride: maiaRoldanDossierPortrait },
    { slug: "soledad-mangia", character: "Nocturna" },
    { slug: "evangelina-martinez", character: "Griseta" },
    { slug: "sofia-orlando", character: "Esthercita" },
    { slug: "federica-tobares", character: "Ivone" },
  ],
] as const;

const castTextsEn = [
  "Amanda's love, drawn beyond the limits of this life.",
  "The ferryman between the living and the afterlife.",
  "Griseta's husband: strength with a tender heart.",
  "A warm-hearted neighbour with a touch of humour.",
  "The sophisticated young man of the neighbourhood.",
  "A symbol of life, tenderness and human purity.",
  "A mystical presence connected to the world of night.",
  "Amanda's sister, full of warmth and sensitivity.",
  "An optimistic presence in the neighbourhood.",
  "A working-class girl with a spirit of her own.",
];

function characterLabel(character: string | undefined, lang: Lang) {
  if (!character) return undefined;
  if (character === "Charon" && lang === "es") return "Caronte";
  return character;
}

const bioHintEn = "Tap each photo to read their story";
const castTaglineEn = "The characters and their stories";

// "Musicians" section: two columns of three. Order matches musiciansRoles in
// showCopyEs/showCopyFr — keep them in sync if this changes.
const musiciansHeadingEn = "Musicians";
const musiciansTaglineEn = "The sound of the story";
const musiciansColumnsEn = [
  [
    {
      slug: "matias-rubino",
      role: "Musical Direction & Bandoneon",
      portraitOverride: matiasRubinoPortrait,
    },
    { slug: "roberto-minondi", role: "Voice & Guitar", portraitOverride: robertoMinondiPortrait },
    { slug: "sergio-milman", role: "Piano", portraitOverride: sergioMilmanPortrait },
  ],
  [
    { slug: "luiza-anastasio", role: "Violin", portraitOverride: luizaAnastasioPortrait },
    { slug: "patricio-cotella", role: "Double Bass", portraitOverride: patricioCotellaPortrait },
    { slug: "franco-zilocchi", role: "Music Production & Drums" },
  ],
] as const;

// "Creative Team" section: two columns of four. Order matches creativeTeamRoles
// in showCopyEs/showCopyFr — keep them in sync if this changes.
const creativeTeamHeadingEn = "Creative Team";
const creativeTeamTaglineEn = "Behind the performance";
const creativeTeamColumnsEn = [
  [
    { slug: "leonardo-luizaga", role: "Direction, Choreography & Costumes" },
    { slug: "edgar-luizaga", role: "Direction & Aerial Choreography" },
    { slug: "maia-roldan", role: "Choreography" },
    { slug: "camila-alegre", role: "Associate Choreographer" },
  ],
  [
    { slug: "ezequiel-lopez", role: "Associate Choreographer" },
    { slug: "ariel-ponce", role: "Lighting Design" },
    { slug: "lucia-ohyama", role: "Executive Production" },
    { slug: "adamantia-andrianou", role: "Social Media Manager" },
  ],
] as const;

function PeopleSectionHeading({
  title,
  tagline,
  hint,
}: {
  title: string;
  tagline: string;
  hint: string;
}) {
  return (
    <div className="mb-12 text-center">
      <span className="mx-auto mb-4 block h-px w-16 bg-primary" />
      <h2 className="font-serif uppercase text-gold text-4xl md:text-[3.5rem] text-balance leading-none">
        {title}
      </h2>
      <p className="mx-auto mt-6 max-w-[760px] text-balance text-[18px] md:text-[22px] text-foreground">
        {tagline}
      </p>
      <p className="mt-3 text-sm text-foreground/70">{hint}</p>
    </div>
  );
}

export function ShowPage({ lang = "en" }: { lang?: Lang }) {
  const copy = lang === "fr" ? showCopyFr : lang === "es" ? showCopyEs : undefined;
  const pageCredits = copy?.credits ?? credits;
  const heroParagraphs = copy?.story ?? heroParagraphsEn;
  const castTexts = copy?.castTexts ?? castTextsEn;
  const musiciansRoles = copy?.musiciansRoles;
  const creativeTeamRoles = copy?.creativeTeamRoles;
  let castTextIndex = -1;
  const reducedMotion = useReducedMotion();
  const [barVisible, setBarVisible] = useState(true);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const [activeBio, setActiveBio] = useState<{ slug: string; label?: string } | null>(null);
  const biographies =
    lang === "fr" ? artistBiographiesFr : lang === "es" ? artistBiographiesEs : null;
  const activeArtistData = activeBio ? artists.find((a) => a.slug === activeBio.slug) : undefined;
  const modalArtist = activeArtistData
    ? {
        name: activeArtistData.name,
        image: activeArtistData.image,
        label: activeBio?.label,
        bio: biographies?.[activeArtistData.slug] ?? activeArtistData.bio,
      }
    : null;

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
            poster={`/videos/hero-poster.jpg?v=${HERO_VIDEO_VERSION}`}
            aria-label="La Muerte del Ángel — Luizaga Brothers"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source
              media="(max-width: 767px)"
              src={`/videos/hero-mobile.mp4?v=${HERO_VIDEO_VERSION}`}
              type="video/mp4"
            />
            <source src={`/videos/hero-desktop.mp4?v=${HERO_VIDEO_VERSION}`} type="video/mp4" />
          </video>
        )}
      </section>

      {/* Bloque 1 — texto izq. / foto der. */}
      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-10 lg:gap-16 items-start">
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
              alt={block1Alt[lang]}
              className="w-full h-auto aspect-[4/3] object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Bloque 2 — foto izq. / texto der. (alternado) */}
      <section className="section-y px-site bg-background surface-2">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-16 items-start">
          <figure className="order-first">
            <img
              src={block2Image.url}
              width={block2Image.width}
              height={block2Image.height}
              loading="lazy"
              alt={block2Alt[lang]}
              className="w-full h-auto aspect-[4/3] object-cover"
            />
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

      {/* The Cast */}
      <section className="section-y px-site bg-background surface-3">
        <div className="max-w-6xl mx-auto">
          <PeopleSectionHeading
            title={copy?.castSectionHeading ?? "The Cast"}
            tagline={copy?.castTagline ?? castTaglineEn}
            hint={copy?.bioHint ?? bioHintEn}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {castColumnsEn.map((column, columnIndex) => (
              <div key={columnIndex}>
                <div className="space-y-8">
                  {column.map((member) => {
                    castTextIndex += 1;
                    const artist = artists.find((a) => a.slug === member.slug);
                    if (!artist) return null;
                    const text = castTexts[castTextIndex];
                    const character = characterLabel(
                      "character" in member ? member.character : undefined,
                      lang,
                    );
                    const portrait =
                      "portraitOverride" in member ? member.portraitOverride : artist.image;
                    const hasBio = artist.bio.length > 0;
                    return (
                      <CastRow
                        key={member.slug}
                        name={artist.name}
                        label={character}
                        image={portrait}
                        description={text}
                        onOpen={
                          hasBio
                            ? () => setActiveBio({ slug: artist.slug, label: character })
                            : undefined
                        }
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Musicians */}
      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-6xl mx-auto">
          <PeopleSectionHeading
            title={copy?.musiciansHeading ?? musiciansHeadingEn}
            tagline={copy?.musiciansTagline ?? musiciansTaglineEn}
            hint={copy?.bioHint ?? bioHintEn}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {musiciansColumnsEn.map((column, columnIndex) => (
              <div key={columnIndex}>
                <div className="space-y-8">
                  {column.map((member, memberIndex) => {
                    const artist = artists.find((a) => a.slug === member.slug);
                    if (!artist) return null;
                    const flatIndex = columnIndex * musiciansColumnsEn[0].length + memberIndex;
                    const role = musiciansRoles?.[flatIndex] ?? member.role;
                    const portrait =
                      "portraitOverride" in member ? member.portraitOverride : artist.image;
                    const hasBio = artist.bio.length > 0;
                    return (
                      <CastRow
                        key={member.slug}
                        name={artist.name}
                        label={role}
                        image={portrait}
                        onOpen={
                          hasBio
                            ? () => setActiveBio({ slug: artist.slug, label: role })
                            : undefined
                        }
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Team */}
      <section className="section-y px-site bg-background surface-2">
        <div className="max-w-6xl mx-auto">
          <PeopleSectionHeading
            title={copy?.creativeTeamHeading ?? creativeTeamHeadingEn}
            tagline={copy?.creativeTeamTagline ?? creativeTeamTaglineEn}
            hint={copy?.bioHint ?? bioHintEn}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {creativeTeamColumnsEn.map((column, columnIndex) => (
              <div key={columnIndex}>
                <div className="space-y-8">
                  {column.map((member, memberIndex) => {
                    const artist = artists.find((a) => a.slug === member.slug);
                    if (!artist) return null;
                    const flatIndex = columnIndex * creativeTeamColumnsEn[0].length + memberIndex;
                    const role = creativeTeamRoles?.[flatIndex] ?? member.role;
                    const hasBio = artist.bio.length > 0;
                    return (
                      <CastRow
                        key={member.slug}
                        name={artist.name}
                        label={role}
                        image={artist.image}
                        onOpen={
                          hasBio
                            ? () => setActiveBio({ slug: artist.slug, label: role })
                            : undefined
                        }
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y px-site bg-background surface-1">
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

      <BioModal artist={modalArtist} lang={lang} onClose={() => setActiveBio(null)} />
    </div>
  );
}
