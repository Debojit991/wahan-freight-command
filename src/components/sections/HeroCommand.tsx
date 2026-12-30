import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { HERO_CONTENT, SERVICES, type QuotePrefillPayload } from "@/data/siteConfig";
import { ArrowButton, MaskedHeading, RevealBlock } from "@/components/motion/MotionPrimitives";

interface HeroCommandProps {
  onQuickRateSubmit: (payload: Omit<QuotePrefillPayload, "triggerCount">) => void;
}

interface NetworkInformationLike {
  saveData?: boolean;
}

type NavigatorWithConnection = Navigator & {
  connection?: NetworkInformationLike;
};

/*
 * Hero video encoding recipe (1280x720 desktop + 960x540 mobile with front-loaded moov atom):
 *   ffmpeg -i input.mp4 -vf "scale=1280:-2" -c:v libx264 -crf 28 -movflags +faststart -an public/videos/hero-freight.mp4
 *   ffmpeg -i input.mp4 -vf "scale=960:-2"  -c:v libx264 -crf 28 -movflags +faststart -an public/videos/hero-freight-mobile.mp4
 *   Optional VP9 WebM companion:
 *   ffmpeg -i input.mp4 -vf "scale=1280:-2" -c:v libvpx-vp9 -crf 33 -b:v 0 -an public/videos/hero-freight.webm
 */
export function HeroCommand({ onQuickRateSubmit }: HeroCommandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const [originCity, setOriginCity] = useState("Kolkata");
  const [destinationCity, setDestinationCity] = useState("Delhi NCR");
  const [serviceMode, setServiceMode] = useState(SERVICES[1]!.id);

  const [isDesktop, setIsDesktop] = useState(true);
  const [isSaveData, setIsSaveData] = useState(false);
  const [manualPlayRequested, setManualPlayRequested] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const nav = navigator as NavigatorWithConnection;
    if (nav.connection?.saveData) {
      setIsSaveData(true);
    }
    if (typeof window.matchMedia !== "function") return undefined;

    const desktopMq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(desktopMq.matches);
    const onDesktopChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    desktopMq.addEventListener("change", onDesktopChange);

    return () => {
      desktopMq.removeEventListener("change", onDesktopChange);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsHeroInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const isConstrained = isSaveData;
  const shouldPlayVideo = isHeroInView && (!isSaveData || manualPlayRequested);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playbackRate = 0.85;

    if (video.readyState >= 2) {
      setIsVideoReady(true);
    }

    if (shouldPlayVideo) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Ignore browser autoplay interruption or jsdom stub behavior
        });
      }
    } else {
      video.pause();
    }
  }, [shouldPlayVideo, isDesktop]);

  const handleQuickRateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickRateSubmit({
      origin: originCity.trim(),
      destination: destinationCity.trim(),
      serviceId: serviceMode,
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0B1220] pt-28 pb-10 text-white sm:pt-32 sm:pb-12"
    >
      {/* Full-Bleed Instant Poster + Crisp Adaptive Hero Video */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        style={shouldReduceMotion ? {} : { y: bgY, scale: bgScale }}
      >
        <img
          src="/images/hero-poster.webp"
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-center opacity-100"
        />
        <video
          ref={videoRef}
          autoPlay={!isConstrained}
          muted
          loop
          playsInline
          preload={isDesktop && !isConstrained ? "auto" : "metadata"}
          poster="/images/hero-poster.webp"
          onCanPlay={() => setIsVideoReady(true)}
          onLoadedData={() => setIsVideoReady(true)}
          onPlaying={() => setIsVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
            isVideoReady && (!isConstrained || manualPlayRequested) ? "opacity-100" : "opacity-0"
          }`}
        >
          <source media="(min-width: 768px)" src="/videos/hero-freight.mp4" type="video/mp4" />
          <source
            media="(max-width: 767px)"
            src="/videos/hero-freight-mobile.mp4"
            type="video/mp4"
          />
          <source src="/videos/hero-freight.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Single Crisp Directional Gradient Scrim + Bottom-Right Corner Mask for Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#0B1220]/85 via-[#0B1220]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 z-[1] h-48 w-72 bg-[radial-gradient(ellipse_at_bottom_right,#0B1220_35%,rgba(11,18,32,0.92)_62%,transparent_88%)]"
      />

      {/* Wide Container so H1 Locks Cleanly onto 2 Bold Lines */}
      <div className="container-editorial relative z-10 flex flex-1 flex-col justify-center py-10 lg:py-16">
        <div className="max-w-5xl">
          <RevealBlock immediate delay={0.04} yOffset={10}>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#F15A3F] uppercase">
              {HERO_CONTENT.eyebrow}
            </p>
          </RevealBlock>

          <MaskedHeading
            as="h1"
            immediate
            delay={0.1}
            lines={HERO_CONTENT.titleLines}
            className="font-display mt-5 text-[clamp(2.35rem,4.75vw,4.75rem)] leading-[1.04] font-bold tracking-[-0.03em] text-white"
          />

          <RevealBlock immediate delay={0.26} yOffset={14}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
              {HERO_CONTENT.subheadline}
            </p>
          </RevealBlock>
        </div>
      </div>

      {/* Bottom Wide Floating Quick Quote Command Bar */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-[1600px] px-3 sm:px-5 lg:px-6">
        <RevealBlock immediate delay={0.32} yOffset={16}>
          <div className="rounded-xl border border-white/20 bg-[#0B1220]/85 p-3.5 backdrop-blur-xl sm:p-5">
            <div className="flex items-center justify-between pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-white uppercase">
                <span className="h-2 w-2 rounded-full bg-[#D9381E]" aria-hidden="true" />
                Quick Quote
              </span>
              <div className="flex items-center gap-3">
                {isConstrained && !manualPlayRequested && (
                  <button
                    type="button"
                    onClick={() => setManualPlayRequested(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/20"
                  >
                    <Play className="h-3 w-3" strokeWidth={2} />
                    Play reel
                  </button>
                )}
                <span className="hidden text-xs text-slate-300 sm:inline">
                  Instant lane &amp; 3PL rate inquiry
                </span>
              </div>
            </div>

            <form
              onSubmit={handleQuickRateSubmit}
              className="grid grid-cols-1 gap-2.5 border-t border-white/15 pt-3 sm:grid-cols-2 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <label htmlFor="quick-origin" className="sr-only">
                  Origin City
                </label>
                <input
                  id="quick-origin"
                  type="text"
                  value={originCity}
                  onChange={(e) => setOriginCity(e.target.value)}
                  placeholder="Origin city"
                  required
                  className="h-12 w-full rounded-lg border border-white/15 bg-white/95 px-4 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-500 focus:border-[#D9381E] focus:outline-none"
                />
              </div>
              <div className="lg:col-span-3">
                <label htmlFor="quick-destination" className="sr-only">
                  Destination City
                </label>
                <input
                  id="quick-destination"
                  type="text"
                  value={destinationCity}
                  onChange={(e) => setDestinationCity(e.target.value)}
                  placeholder="Destination city"
                  required
                  className="h-12 w-full rounded-lg border border-white/15 bg-white/95 px-4 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-500 focus:border-[#D9381E] focus:outline-none"
                />
              </div>
              <div className="lg:col-span-3">
                <label htmlFor="quick-service" className="sr-only">
                  Service Mode
                </label>
                <select
                  id="quick-service"
                  value={serviceMode}
                  onChange={(e) => setServiceMode(e.target.value)}
                  className="h-12 w-full rounded-lg border border-white/15 bg-white/95 px-3.5 text-sm font-medium text-slate-900 focus:border-[#D9381E] focus:outline-none"
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
              <div className="lg:col-span-3">
                <ArrowButton type="submit" variant="signal" size="lg" className="h-12 w-full">
                  Get Rate
                </ArrowButton>
              </div>
            </form>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
