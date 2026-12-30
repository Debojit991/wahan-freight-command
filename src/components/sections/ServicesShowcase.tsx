import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Layers, ShieldCheck, Snowflake, TrainFront, Truck, Warehouse } from "lucide-react";
import { SERVICES, type ServiceIconKey, type ServiceItem } from "@/data/siteConfig";
import {
  EASE_EDITORIAL,
  MaskedHeading,
  RevealBlock,
  VIEWPORT_ONCE,
} from "@/components/motion/MotionPrimitives";

interface ServicesShowcaseProps {
  onQuoteService: (serviceId: string) => void;
}

const ICON_MAP: Record<ServiceIconKey, typeof Warehouse> = {
  warehouse: Warehouse,
  truck: Truck,
  train: TrainFront,
  layers: Layers,
  shield: ShieldCheck,
  snowflake: Snowflake,
};

const SERVICE_SHORT_BADGE: Record<string, string> = {
  "warehousing-wms": "01 // WMS",
  "transportation-tms": "02 // TMS",
  "cfa-operations": "03 // CFA",
  "integrated-3pl": "04 // 3PL",
  "value-added-services": "05 // VAS",
  "agri-cold-chain": "06 // COLD-CHAIN",
};

interface BentoCardProps {
  service: ServiceItem;
  index: number;
  isPopped: boolean;
  isVideoPlaying: boolean;
  isHovered: boolean;
  progressKey: string;
  onActivate: () => void;
  onDeactivate: () => void;
  onQuoteService: (serviceId: string) => void;
  className?: string;
}

function BentoServiceCard({
  service,
  index,
  isPopped,
  isVideoPlaying,
  isHovered,
  progressKey,
  onActivate,
  onDeactivate,
  onQuoteService,
  className = "",
}: BentoCardProps) {
  const shouldReduce = useReducedMotion();
  const Icon = ICON_MAP[service.icon];
  const badgeLabel = SERVICE_SHORT_BADGE[service.id] ?? service.index;
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const attemptPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Ignore browser autoplay interruption or jsdom stub
      });
    }
  };

  // Strict single-card media sync: play from 0:00 when popped/active, pause & reset all others
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVideoPlaying) {
      video.muted = true;
      video.defaultMuted = true;
      if (video.readyState === 0) {
        video.load();
      } else if (video.currentTime !== 0) {
        video.currentTime = 0;
      }
      attemptPlay();
      return;
    }

    video.pause();
    if (video.readyState >= 1 && video.currentTime !== 0) {
      video.currentTime = 0;
    }
  }, [isVideoPlaying]);

  return (
    <motion.article
      initial={shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{
        opacity: 1,
        y: isPopped ? -6 : 0,
        scale: isPopped ? 1.03 : 1,
      }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.42,
        delay: shouldReduce ? 0 : index * 0.04,
        ease: EASE_EDITORIAL,
      }}
      onMouseEnter={onActivate}
      onPointerEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          onDeactivate();
        }
      }}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-xl border bg-[#0F172A] bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white transition-all duration-300 ${
        isPopped
          ? "z-20 border-[#D9381E] shadow-[0_20px_45px_rgba(11,18,32,0.28)]"
          : "z-0 border-slate-200 shadow-none"
      } ${className}`}
    >
      {/* Always-mounted static poster image (zero blank flash + mobile display) */}
      <img
        src={service.posterImage}
        alt={service.imageAlt}
        loading="eager"
        className={`absolute inset-0 z-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out ${
          isVideoPlaying
            ? "scale-[1.04]"
            : isPopped
              ? "scale-[1.05]"
              : "scale-100 group-hover:scale-105"
        }`}
      />

      {/* Active Video Layer (sits above z-0 poster, beneath z-[2] scrim) */}
      <video
        ref={videoRef}
        src={service.hoverVideo}
        poster={service.posterImage}
        autoPlay={isVideoPlaying}
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => {
          if (isVideoPlaying) attemptPlay();
        }}
        onLoadedData={() => {
          if (isVideoPlaying) attemptPlay();
        }}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover object-center transition-opacity duration-300 ease-out ${
          isVideoPlaying ? "scale-[1.04] opacity-100" : "scale-100 opacity-0"
        }`}
      />

      {/* Rich Dark Bottom Gradient Scrim Above Image & Video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/55 to-transparent"
      />

      {/* Top Category Pill & Icon */}
      <div className="relative z-10 mb-auto flex items-center justify-between p-5 sm:p-6">
        <span
          className={`tabular-nums rounded-md border px-2.5 py-1 text-[11px] font-semibold tracking-wider backdrop-blur-md transition-colors duration-300 ${
            isPopped
              ? "border-[#D9381E] bg-[#D9381E] text-white"
              : "border-white/20 bg-[#0B1220]/75 text-white"
          }`}
        >
          {badgeLabel}
        </span>
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border backdrop-blur-md transition-colors duration-300 ${
            isPopped
              ? "border-[#D9381E] bg-[#D9381E] text-white"
              : "border-white/20 bg-[#0B1220]/70 text-white group-hover:border-[#D9381E] group-hover:bg-[#D9381E]"
          }`}
        >
          <Icon className="h-4 w-4" strokeWidth={1.5} />
        </span>
      </div>

      {/* Bottom Content Block */}
      <div className="relative z-10 p-6">
        <h3
          className={`font-display line-clamp-2 font-bold tracking-tight text-white ${
            service.featured ? "text-2xl sm:text-[1.7rem]" : "text-lg sm:text-xl"
          }`}
        >
          {service.title}
        </h3>

        <p
          className={`mt-2 leading-snug text-slate-200/90 ${
            service.featured ? "max-w-lg text-sm" : "text-xs sm:text-sm"
          }`}
        >
          {service.summary}
        </p>

        {service.featured && (
          <div className="mt-3.5 flex flex-wrap gap-2">
            {service.highlights.slice(0, 2).map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 border-t border-white/15 pt-3.5">
          <button
            type="button"
            onClick={() => onQuoteService(service.id)}
            className={`group/btn inline-flex cursor-pointer items-center gap-2 text-sm font-semibold transition-colors ${
              isPopped ? "text-[#F15A3F]" : "text-white hover:text-[#F15A3F]"
            }`}
          >
            <span>Quote Service</span>
            <span
              aria-hidden="true"
              className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden"
            >
              <span className="inline-block transition-transform duration-200 group-hover/btn:translate-x-[140%]">
                →
              </span>
              <span className="absolute -translate-x-[140%] transition-transform duration-200 group-hover/btn:translate-x-0">
                →
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Video Loading Progress Line (4s Sync) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] overflow-hidden transition-opacity duration-200 ${
          isPopped ? "bg-white/20 opacity-100" : "bg-transparent opacity-0 group-hover:opacity-100"
        }`}
      >
        {isPopped && (
          <span
            key={progressKey}
            className={`block h-full w-full origin-left bg-[#D9381E] ${
              isHovered ? "animate-video-progress-loop" : "animate-video-progress"
            }`}
          />
        )}
      </span>
    </motion.article>
  );
}

export function ServicesShowcase({ onQuoteService }: ServicesShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const framerInView = useInView(sectionRef, { amount: "some" });
  const [observerInView, setObserverInView] = useState(false);

  const [autoIndex, setAutoIndex] = useState(0);
  const [cycleTick, setCycleTick] = useState(0);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setObserverInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setObserverInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const inView = observerInView || framerInView;

  // Automatic 4-second showcase loop: pops out each card in sequence & plays its 4s video
  useEffect(() => {
    if (!inView || hoveredCardId !== null) return;
    const timer = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % SERVICES.length);
      setCycleTick((prev) => prev + 1);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [inView, hoveredCardId]);

  // Clear hover override and pause/reset all videos when section leaves viewport
  useEffect(() => {
    if (!inView) {
      setHoveredCardId(null);
    }
  }, [inView]);

  const activeCardId = inView ? (hoveredCardId ?? SERVICES[autoIndex]!.id) : null;

  const flagshipServices = SERVICES.filter((s) => s.featured);
  const coreServices = SERVICES.filter((s) => !s.featured);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#F5F6F8] py-14 text-[#0F172A] lg:py-20"
    >
      <div className="container-editorial">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12 lg:pb-10">
          <div className="lg:col-span-7">
            <RevealBlock yOffset={10}>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#D9381E] uppercase">
                Core Capabilities
              </p>
            </RevealBlock>
            <MaskedHeading
              as="h2"
              lines={["Six Integrated Modes.", "One Accountable Partner."]}
              className="font-display mt-2.5 text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06] font-bold tracking-[-0.025em] text-[#0B1220]"
            />
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <RevealBlock delay={0.08} yOffset={10}>
              <p className="max-w-[46ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                Dedicated warehousing, pan-India fleet operations, railway-siding CFA, and
                temperature-controlled logistics engineered around enterprise SLAs.
              </p>
            </RevealBlock>
          </div>
        </div>

        {/* Unified Showcase Container: Auto-cycles 4s per card & honors hover override */}
        <div onMouseLeave={() => setHoveredCardId(null)}>
          {/* Row 1: Two Flagship Cards */}
          <div
            onMouseLeave={() => setHoveredCardId(null)}
            className="grid grid-cols-1 gap-5 lg:grid-cols-12"
          >
            {flagshipServices.map((service, idx) => {
              const isCardActive = activeCardId === service.id;
              const isHovered = hoveredCardId === service.id;
              return (
                <BentoServiceCard
                  key={service.id}
                  service={service}
                  index={idx}
                  isPopped={isCardActive}
                  isVideoPlaying={isCardActive}
                  isHovered={isHovered}
                  progressKey={
                    isHovered ? `hover-${service.id}` : `auto-${service.id}-${cycleTick}`
                  }
                  onActivate={() => {
                    setHoveredCardId(service.id);
                    setAutoIndex(idx);
                  }}
                  onDeactivate={() => {
                    setHoveredCardId((prev) => (prev === service.id ? null : prev));
                  }}
                  onQuoteService={onQuoteService}
                  className="h-[360px] sm:h-[380px] lg:col-span-6"
                />
              );
            })}
          </div>

          {/* Row 2: Four 9:16 Portrait Visual Cards */}
          <div
            onMouseLeave={() => setHoveredCardId(null)}
            className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {coreServices.map((service, idx) => {
              const globalIdx = idx + 2;
              const isCardActive = activeCardId === service.id;
              const isHovered = hoveredCardId === service.id;
              return (
                <BentoServiceCard
                  key={service.id}
                  service={service}
                  index={globalIdx}
                  isPopped={isCardActive}
                  isVideoPlaying={isCardActive}
                  isHovered={isHovered}
                  progressKey={
                    isHovered ? `hover-${service.id}` : `auto-${service.id}-${cycleTick}`
                  }
                  onActivate={() => {
                    setHoveredCardId(service.id);
                    setAutoIndex(globalIdx);
                  }}
                  onDeactivate={() => {
                    setHoveredCardId((prev) => (prev === service.id ? null : prev));
                  }}
                  onQuoteService={onQuoteService}
                  className="aspect-[9/16] w-full"
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
