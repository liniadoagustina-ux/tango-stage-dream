import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { homeCopy, footerCopy, bookingLabel, type Lang } from "@/lib/i18n";
import { gallery } from "@/data/gallery";
import showPoster from "@/assets/show-poster/la-muerte-del-angel.jpg";
import luizagaBrothers from "@/assets/home/luizaga-brothers-v4.jpg";
import companyEnsemble from "@/assets/home/company-ensemble.jpg";

const galleryTeaserIndexes = [2, 4, 7, 13];
const welcomePhotoIndex = 6;

export function HomePage({ lang }: { lang: Lang }) {
  const copy = homeCopy[lang];
  const galleryTeaserPhotos = galleryTeaserIndexes.map((i) => gallery[i]);
  const welcomePhoto = gallery[welcomePhotoIndex];

  return (
    <>
      <Hero lang={lang} />

      {/* Welcome to the company */}
      <section className="section-y px-site bg-background surface-2">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="font-serif uppercase text-gold text-4xl md:text-[3.5rem] leading-none text-balance">
              {copy.welcomeTitle}
            </h2>
            <p className="mt-6 text-gold text-[22px] md:text-[28px] leading-snug text-balance">
              {footerCopy[lang].tagline}
            </p>
            <p className="mt-6 text-foreground/90 text-base md:text-lg leading-relaxed">
              {copy.welcomeText}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button asChild className="h-auto w-full sm:w-auto">
                <Link
                  to={copy.companyTo}
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-red text-primary-foreground text-sm uppercase tracking-[0.12em] rounded-sm"
                >
                  {copy.welcomeCta}
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto w-full sm:w-auto">
                <Link
                  to={copy.showTo}
                  hash="trailer"
                  className="inline-flex items-center justify-center px-8 py-4 border border-foreground/40 text-foreground text-sm uppercase tracking-[0.12em] rounded-sm hover:bg-foreground hover:text-background transition-colors duration-200"
                >
                  {copy.trailerCta}
                </Link>
              </Button>
            </div>
          </div>
          <figure>
            <img
              src={welcomePhoto.desktopUrl}
              srcSet={`${welcomePhoto.mobileUrl} 800w, ${welcomePhoto.desktopUrl} 2000w`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              width={welcomePhoto.width}
              height={welcomePhoto.height}
              loading="lazy"
              alt={welcomePhoto.alts[lang]}
              className="w-full aspect-[4/5] object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Our shows */}
      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif uppercase text-gold text-4xl md:text-[3.5rem] leading-none mb-8 md:mb-12">
            {copy.ourShowsHeading}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-16 items-center">
            <Link to={copy.showTo} className="group block order-last lg:order-first">
              <img
                src={showPoster}
                alt={copy.showPosterAlt}
                loading="lazy"
                className="w-full h-auto transition-transform duration-[400ms] ease-out group-hover:scale-[1.04]"
              />
            </Link>
            <div>
              <Link to={copy.showTo} className="group block">
                <h3 className="font-serif uppercase text-gold text-2xl leading-none">
                  {copy.showName}
                </h3>
                <p className="mt-3 text-foreground/90">{copy.showLine}</p>
              </Link>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button asChild className="h-auto w-full sm:w-auto">
                  <Link
                    to={copy.showTo}
                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-red text-primary-foreground text-sm uppercase tracking-[0.12em] rounded-sm"
                  >
                    {copy.discoverShowCta}
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-auto w-full sm:w-auto">
                  <Link
                    to={copy.showTo}
                    hash="trailer"
                    className="inline-flex items-center justify-center px-8 py-4 border border-foreground/40 text-foreground text-sm uppercase tracking-[0.12em] rounded-sm hover:bg-foreground hover:text-background transition-colors duration-200"
                  >
                    {copy.trailerCta}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Creators */}
      <section className="section-y px-site bg-background surface-3">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="order-last md:order-first">
            <img
              src={luizagaBrothers}
              alt={copy.creatorsPhotoAlt}
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
          <div className="order-first md:order-last">
            <p className="font-serif italic font-semibold text-gold text-2xl">
              {copy.creatorsKicker}
            </p>
            <h2 className="mt-2 font-serif uppercase text-gold text-4xl md:text-5xl leading-none">
              {copy.creatorsTitle}
            </h2>
            <p className="mt-4 text-gold text-lg md:text-xl">{copy.creatorsTagline}</p>
            <div className="mt-6 space-y-2 text-foreground/90">
              {copy.creatorsBios.map((bio) => (
                <p key={bio}>{bio}</p>
              ))}
            </div>
            <Link
              to={copy.companyTo}
              className="mt-8 inline-block text-xs uppercase tracking-luxe text-foreground/80 hover:text-foreground border-b border-foreground/30 pb-1"
            >
              {copy.creatorsLink}
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="section-y px-site bg-background surface-1">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-8 md:mb-12">
            <h2 className="font-serif uppercase text-gold text-4xl md:text-[3.5rem] leading-none">
              {copy.galleryTeaserHeading}
            </h2>
            <Link
              to={copy.showTo}
              className="text-xs uppercase tracking-luxe text-foreground/80 hover:text-foreground border-b border-foreground/30 pb-1"
            >
              {copy.galleryTeaserLink}
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryTeaserPhotos.map((photo) => (
              <Link key={photo.key} to={copy.showTo} className="block aspect-[3/2] overflow-hidden">
                <img
                  src={photo.desktopUrl}
                  srcSet={`${photo.mobileUrl} 800w, ${photo.desktopUrl} 2000w`}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alts[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bring the story to your stage */}
      <section className="relative w-full h-[70vh] overflow-hidden bg-background section-edge-t">
        <img
          src={companyEnsemble}
          alt={copy.closingPhotoAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-site">
          <p className="uppercase text-gold text-sm tracking-[0.15em]">{copy.closingKicker}</p>
          <h2 className="mt-4 font-serif uppercase text-gold text-4xl md:text-6xl leading-none max-w-3xl text-balance">
            {copy.closingTitle}
          </h2>
          <Button asChild className="h-auto mt-8">
            <a
              href="mailto:luizagabros@gmail.com"
              className="inline-flex items-center px-8 py-4 bg-gradient-red text-primary-foreground text-sm uppercase tracking-[0.12em] rounded-sm"
            >
              {bookingLabel[lang]}
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
