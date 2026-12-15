import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { homeCopy, bookingLabel, type Lang } from "@/lib/i18n";
import showPoster from "@/assets/show-poster/la-muerte-del-angel.jpg";
import tangoPhoto from "@/assets/home-languages/tango.jpg";
import theatrePhoto from "@/assets/home-languages/theatre.jpg";
import musicPhoto from "@/assets/home-languages/music.jpg";
import aerialPhoto from "@/assets/home-languages/aerial.jpg";
import loveDefiesDeath from "@/assets/home/love-defies-death.jpg";
import luizagaBrothers from "@/assets/home/luizaga-brothers.jpg";
import companyEnsemble from "@/assets/home/company-ensemble.jpg";

const languagePhotoFiles = [tangoPhoto, theatrePhoto, musicPhoto, aerialPhoto];

export function HomePage({ lang }: { lang: Lang }) {
  const copy = homeCopy[lang];
  const languagePhotos = languagePhotoFiles.map((src, i) => ({
    src,
    label: copy.languagesLabels[i],
    alt: copy.languagesAlts[i],
  }));

  return (
    <>
      <Hero lang={lang} />

      {/* Introduction */}
      <section className="section-y px-site bg-background surface-2">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[45fr_55fr] gap-10 md:gap-16 items-center">
          <div>
            <h2 className="font-serif uppercase text-gold text-4xl md:text-[3.5rem] leading-none text-balance">
              {copy.introTitle}
            </h2>
            <p className="mt-6 text-gold text-[22px] md:text-[28px] leading-snug text-balance">
              {copy.introTagline}
            </p>
            <p className="mt-6 max-w-xl text-foreground/90 text-base md:text-lg leading-relaxed">
              {copy.introText}
            </p>
            <Button asChild className="h-auto mt-8">
              <Link
                to={copy.showTo}
                className="inline-flex items-center px-8 py-4 bg-gradient-red text-primary-foreground text-sm uppercase tracking-[0.12em] rounded-sm"
              >
                {copy.introCta}
              </Link>
            </Button>
          </div>
          <div>
            <img
              src={showPoster}
              alt={copy.introPosterAlt}
              loading="lazy"
              width={1448}
              height={1086}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* One shared language */}
      <section className="section-y bg-background surface-1">
        <div className="px-6 md:px-0">
          <div className="relative mx-auto max-w-[1100px] aspect-[1.07/1] overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/70 to-transparent pt-4 pb-10 md:pt-6 md:pb-14">
              <h2 className="text-center font-serif italic font-semibold text-foreground text-[30px] md:text-[64px] leading-[1.05] text-balance">
                {copy.languagesTitle}
              </h2>
            </div>
            <div className="grid h-full grid-cols-4">
              {languagePhotos.map((photo, i) => (
                <div key={photo.label} className="relative h-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 pt-8 pb-3 md:pb-4">
                    <p className="text-center uppercase text-gold text-[11px] md:text-[16px] tracking-[0.12em]">
                      {photo.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* A love that defies death */}
      <section className="relative w-full h-[70svh] md:h-[80vh] overflow-hidden bg-background">
        <img
          src={loveDefiesDeath}
          alt={copy.loveAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
        <div className="relative z-10 flex h-full items-center px-site">
          <p className="max-w-[320px] md:max-w-[600px] font-serif italic font-semibold text-foreground text-[40px] md:text-[72px] leading-[1.05] text-balance">
            {copy.loveQuote}
          </p>
        </div>
      </section>

      {/* The production at a glance */}
      <section className="section-y px-site bg-background surface-2">
        <div className="max-w-4xl mx-auto">
          <SectionHeading align="center">{copy.glanceHeading}</SectionHeading>
          <dl className="mx-auto max-w-[760px] border-t border-foreground/15">
            {copy.glanceRows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-1 md:gap-6 py-5 border-b border-foreground/15"
              >
                <dt className="uppercase text-gold text-sm tracking-[0.15em]">{row.label}</dt>
                <dd className="text-foreground text-lg">{row.value}</dd>
              </div>
            ))}
          </dl>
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

      {/* Bring the story to your stage */}
      <section className="relative w-full h-[70vh] overflow-hidden bg-background">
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
