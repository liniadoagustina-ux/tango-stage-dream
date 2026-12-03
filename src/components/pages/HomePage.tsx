import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useReducedMotion } from "framer-motion";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { Trailer } from "@/components/Trailer";
import { SectionHeading } from "@/components/SectionHeading";
import { artists, featuredSlugs } from "@/data/artists";
import { images } from "@/data/images";
import { homeCopy, footerCopy, type Lang } from "@/lib/i18n";
const stageTango = images["stage-tango"].url;
const stageAerial = images["stage-5"].url;
const stageTheatre = images["stage-4"].url;
const showLogoAsset = images["la-muerte-del-angel-137"];
const pillarImages = [stageTango, stageAerial, stageTheatre];
const featuredArtists = featuredSlugs.map((slug) => artists.find((a) => a.slug === slug)!);

export function HomePage({ lang }: { lang: Lang }) {
  const copy = homeCopy[lang];
  const reducedMotion = useReducedMotion();
  return (
    <>
      <Hero lang={lang} />

      <section className="relative section-y px-site bg-background surface-2 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-curtain opacity-40" />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="mx-auto mb-8 block h-px w-16 bg-primary" />
          <p className="font-serif text-3xl md:text-5xl leading-tight text-balance">
            {copy.manifesto}
          </p>
          <p className="mt-6 text-xs md:text-sm uppercase tracking-luxe text-primary">
            {footerCopy[lang].tagline}
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-1">
          {copy.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="group relative aspect-[3/4] overflow-hidden">
                <img
                  width={1920}
                  height={1280}
                  src={pillarImages[i]}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-2 md:p-8">
                  <h3 className="font-serif text-sm md:text-3xl leading-tight mb-0 md:mb-2">
                    {p.title}
                  </h3>
                  <p className="hidden md:block text-base text-foreground/85 max-w-xs">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Show teaser */}
      <section className="relative pb-[72px] md:pb-[120px] bg-background surface-3">
        <figure className="relative w-full h-[80vh] min-h-[420px] overflow-hidden">
          {reducedMotion ? (
            <img
              width={showLogoAsset.width}
              height={showLogoAsset.height}
              loading="lazy"
              src={showLogoAsset.url}
              alt="La Muerte del Ángel — Luizaga Brothers"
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
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 px-site pb-10 md:pb-16">
            <div className="max-w-7xl mx-auto">
              <span className="block h-px w-16 bg-primary mb-4" />
              <h2 className="font-serif text-foreground text-5xl sm:text-6xl md:text-[6rem] text-balance">
                {copy.showTitle}
              </h2>
            </div>
          </figcaption>
        </figure>
        <div className="px-site mt-12 md:mt-16">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-center">
            <div className="md:col-span-5">
              <p className="text-foreground/90">{copy.showText}</p>
              <Button asChild className="h-auto">
                <Link
                  to={copy.showTo}
                  className="mt-8 inline-flex items-center px-8 py-4 bg-gradient-red text-primary-foreground text-sm uppercase tracking-[0.12em] rounded-sm"
                >
                  {copy.showCta}
                </Link>
              </Button>
            </div>
            <div id="trailer" className="md:col-span-7 scroll-mt-24">
              <Trailer compact lang={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* Artists strip */}
      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <Reveal>
              <SectionHeading className="mb-0">{copy.castHeading}</SectionHeading>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to={copy.castLinkTo}
                className="text-xs uppercase tracking-luxe text-foreground/80 hover:text-foreground border-b border-foreground/30 pb-1"
              >
                {copy.castLink}
              </Link>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredArtists.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <Link
                  to={copy.castLinkTo}
                  className="block group relative aspect-[4/5] overflow-hidden rounded-sm"
                >
                  <img
                    width={a.imageWidth}
                    height={a.imageHeight}
                    src={a.portraits?.[0] ?? a.image}
                    alt={a.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-serif text-lg leading-tight">{a.name}</p>
                    <p className="text-xs uppercase tracking-luxe text-muted-foreground mt-1">
                      {lang !== "en" ? copy.castRoles[i] : (a.character ?? a.discipline)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
