import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { heroCopy, type Lang } from "@/lib/i18n";

const HERO_VIDEO_VERSION = "6";

export function Hero({ lang = "en" }: { lang?: Lang }) {
  const copy = heroCopy[lang];
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
    } else if (video.paused) {
      video.play().catch(() => {});
    }
  }, [reducedMotion]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <section className="w-full bg-background">
      <div className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden bg-black">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{ transform: "translateZ(0)" }}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster={`/videos/hero-poster.jpg?v=${HERO_VIDEO_VERSION}`}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source
            media="(max-width: 767px)"
            src={`/videos/hero-mobile.mp4?v=${HERO_VIDEO_VERSION}`}
            type="video/mp4"
          />
          <source src={`/videos/hero-desktop.mp4?v=${HERO_VIDEO_VERSION}`} type="video/mp4" />
        </video>

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? copy.pauseVideo : copy.playVideo}
          className="absolute bottom-6 right-6 md:bottom-8 md:right-8 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" fill="currentColor" />
          ) : (
            <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
          )}
        </button>
      </div>

      <div className="px-site py-16 md:py-24">
        <div className="max-w-7xl mx-auto w-full">
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.4 }}
            className="font-serif text-5xl md:text-7xl lg:text-[6rem] leading-none text-balance text-foreground max-w-5xl"
          >
            {copy.titleA}
            <br />
            <span className="text-foreground">{copy.titleB}</span>
          </motion.h1>
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.4 }}
            className="mt-8 max-w-xl text-base md:text-lg text-foreground/80 leading-relaxed"
          >
            {copy.text}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button asChild className="h-auto">
              <Link
                to={copy.primaryTo}
                className="inline-flex items-center px-8 py-4 bg-gradient-red text-primary-foreground text-sm uppercase tracking-[0.1em] font-medium rounded-sm"
              >
                {copy.primary}
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto">
              <Link
                to={copy.primaryTo}
                hash="trailer"
                className="inline-flex items-center px-8 py-4 border border-foreground/40 text-foreground text-sm uppercase tracking-[0.1em] font-medium rounded-sm hover:bg-foreground hover:text-background transition-colors duration-200"
              >
                {copy.secondary}
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
