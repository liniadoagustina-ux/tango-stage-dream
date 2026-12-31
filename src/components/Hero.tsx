import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { heroCopy, type Lang } from "@/lib/i18n";

const HERO_VIDEO_VERSION = "10";

export function Hero({ lang = "en" }: { lang?: Lang }) {
  const copy = heroCopy[lang];
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [poster, setPoster] = useState<string | undefined>(undefined);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    setPoster(
      isMobile
        ? `/videos/hero-poster-mobile.jpg?v=${HERO_VIDEO_VERSION}`
        : `/videos/hero-poster.jpg?v=${HERO_VIDEO_VERSION}`,
    );
  }, []);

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
    <section className="w-full bg-background section-edge-b">
      <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-[80vh] overflow-hidden bg-black">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{ transform: "translateZ(0)" }}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster={poster}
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
    </section>
  );
}
