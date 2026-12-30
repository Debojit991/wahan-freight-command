import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HERO_CONTENT, SERVICES, type QuotePrefillPayload } from "@/data/siteConfig";
import { ArrowButton, MaskedHeading, RevealBlock } from "@/components/motion/MotionPrimitives";

interface HeroCommandProps {
  onQuickRateSubmit: (payload: Omit<QuotePrefillPayload, "triggerCount">) => void;
}

export function HeroCommand({ onQuickRateSubmit }: HeroCommandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.09]);

  const [originCity, setOriginCity] = useState("Kolkata");
  const [destinationCity, setDestinationCity] = useState("Delhi NCR");
  const [serviceMode, setServiceMode] = useState(SERVICES[1]!.id);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = 0.8;
    if (shouldReduceMotion) {
      video.pause();
    }
  }, [shouldReduceMotion]);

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
      {/* Full-Bleed Ambient Hero Video with Poster Fallback */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        style={{ y: bgY, scale: bgScale }}
      >
        <video
          ref={videoRef}
          autoPlay={!shouldReduceMotion}
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster.webp"
          className="h-full w-full object-cover object-center opacity-90"
        >
          <source src="/videos/hero-freight.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Directional Maritime Scrim + Bottom Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#0B1220]/90 via-[#0B1220]/60 to-[#0B1220]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-52 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/75 to-transparent"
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

      {/* Bottom Floating Quick Quote Command Bar */}
      <div className="container-editorial relative z-10 mt-6">
        <RevealBlock immediate delay={0.32} yOffset={16}>
          <div className="rounded-xl border border-white/20 bg-[#0B1220]/80 p-3 backdrop-blur-xl sm:p-4">
            <div className="flex items-center justify-between pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-white uppercase">
                <span className="h-2 w-2 rounded-full bg-[#D9381E]" aria-hidden="true" />
                Quick Quote
              </span>
              <span className="hidden text-xs text-slate-300 sm:inline">
                Instant lane &amp; 3PL rate inquiry
              </span>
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
