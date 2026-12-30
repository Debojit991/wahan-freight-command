import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Layers, ShieldCheck, Snowflake, TrainFront, Truck, Warehouse } from "lucide-react";
import { SERVICES, type ServiceIconKey, type ServiceItem } from "@/data/siteConfig";
import { EASE_EDITORIAL, MaskedHeading, RevealBlock } from "@/components/motion/MotionPrimitives";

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

// Progressive sticky deck classes on ALL viewports (including mobile < md)
const STICKY_DECK_CLASSES: readonly string[] = [
  "sticky top-20 z-10 md:top-24",
  "sticky top-24 z-20 md:top-28",
  "sticky top-28 z-30 md:top-32",
  "sticky top-32 z-40 md:top-36",
  "sticky top-36 z-50 md:top-40",
  "sticky top-40 z-[60] md:top-44",
];

interface StackedCardProps {
  service: ServiceItem;
  index: number;
  totalCards: number;
  deckProgress: MotionValue<number>;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onQuoteService: (serviceId: string) => void;
  onVisibilityChange: (serviceId: string, ratio: number, isIntersecting: boolean) => void;
}

function StackedServiceCard({
  service,
  index,
  totalCards,
  deckProgress,
  isActive,
  onActivate,
  onDeactivate,
  onQuoteService,
  onVisibilityChange,
}: StackedCardProps) {
  const shouldReduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const Icon = ICON_MAP[service.icon];
  const badgeLabel = SERVICE_SHORT_BADGE[service.id] ?? service.index;
  const stickyClass = STICKY_DECK_CLASSES[index] ?? "sticky top-20 z-10 md:top-24";

  // Smooth scroll depth as subsequent cards slide over this card
  const isLastCard = index === totalCards - 1;
  const startRange = index / totalCards;
  const endRange = Math.min((index + 1.15) / totalCards, 1);

  const depthScale = useTransform(deckProgress, [startRange, endRange], [1, isLastCard ? 1 : 0.96]);
  const depthY = useTransform(deckProgress, [startRange, endRange], [0, isLastCard ? 0 : -8]);
  const veilOpacity = useTransform(
    deckProgress,
    [startRange, endRange],
    [0, isLastCard ? 0 : 0.25],
  );

  // Cross-viewport scroll-focus tracking (threshold: 0.55 centered in viewport)
  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          onVisibilityChange(service.id, entry.intersectionRatio, entry.isIntersecting);
        }
      },
      { threshold: [0, 0.55], rootMargin: "-12% 0px -12% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [service.id, onVisibilityChange]);

  const isVideoPlaying = isActive;

  const attemptPlay = useCallback(() => {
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
  }, []);

  // Strict single-card video lifecycle: play active desktop card, pause & reset all others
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
  }, [isVideoPlaying, attemptPlay]);

  return (
    <div ref={cardRef} className={stickyClass}>
      <motion.article
        style={shouldReduce ? {} : { scale: depthScale, y: depthY }}
        onPointerEnter={onActivate}
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
        onFocus={onActivate}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            onDeactivate();
          }
        }}
        className={`group relative flex h-[380px] w-full flex-col justify-between overflow-hidden rounded-2xl border bg-[#0F172A] bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white transition-colors duration-300 sm:h-[420px] lg:h-[460px] ${
          isActive
            ? "border-[#D9381E] shadow-[0_24px_54px_rgba(11,18,32,0.34)]"
            : "border-white/15 shadow-[0_14px_34px_rgba(11,18,32,0.18)]"
        }`}
      >
        {/* Static Poster Layer (always mounted, mobile stays on static poster) */}
        <img
          src={service.posterImage}
          alt={service.imageAlt}
          loading="eager"
          className={`absolute inset-0 z-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out ${
            isVideoPlaying ? "scale-[1.03]" : "scale-100 group-hover:scale-[1.03]"
          }`}
        />

        {/* Active Video Layer (plays on both mobile & desktop for the single active card) */}
        <video
          ref={videoRef}
          src={service.hoverVideo}
          poster={service.posterImage}
          autoPlay={isVideoPlaying}
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => {
            if (isVideoPlaying) attemptPlay();
          }}
          onLoadedData={() => {
            if (isVideoPlaying) attemptPlay();
          }}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover object-center transition-opacity duration-300 ease-out ${
            isVideoPlaying ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Base Scrim for Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/55 to-[#0B1220]/20"
        />

        {/* Scroll Depth Darkening Veil as Next Card Overlaps */}
        {!shouldReduce && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: veilOpacity }}
            className="pointer-events-none absolute inset-0 z-[3] bg-[#0B1220]"
          />
        )}

        {/* Top Bar: Service Code + Icon */}
        <div className="relative z-10 flex items-center justify-between p-5 sm:p-8">
          <span
            className={`tabular-nums rounded-md border px-3 py-1 text-xs font-semibold tracking-wider backdrop-blur-md transition-colors duration-300 ${
              isActive
                ? "border-[#D9381E] bg-[#D9381E] text-white"
                : "border-white/20 bg-[#0B1220]/75 text-white"
            }`}
          >
            {badgeLabel}
          </span>

          <span
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border backdrop-blur-md transition-colors duration-300 ${
              isActive
                ? "border-[#D9381E] bg-[#D9381E] text-white"
                : "border-white/20 bg-[#0B1220]/70 text-white group-hover:border-[#D9381E] group-hover:bg-[#D9381E]"
            }`}
          >
            <Icon className="h-4 w-4" strokeWidth={1.6} />
          </span>
        </div>

        {/* Bottom Editorial Content */}
        <div className="relative z-10 grid grid-cols-1 items-end gap-5 p-5 sm:p-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wider text-[#F15A3F] uppercase">
              {service.tagline}
            </p>
            <h3 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2rem]">
              {service.title}
            </h3>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
              {service.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {service.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-start border-t border-white/15 pt-4 lg:col-span-4 lg:justify-end lg:border-t-0 lg:pt-0">
            <button
              type="button"
              onClick={() => onQuoteService(service.id)}
              className="group/btn inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#D9381E] hover:text-white"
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
      </motion.article>
    </div>
  );
}

export function ServicesShowcase({ onQuoteService }: ServicesShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const visibilityMapRef = useRef<Map<string, number>>(new Map());

  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [scrollActiveId, setScrollActiveId] = useState<string | null>(null);
  const [sectionInView, setSectionInView] = useState(false);

  const { scrollYProgress: deckProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });

  // Pause & reset all service videos when leaving the Services section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setSectionInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setSectionInView(entry.isIntersecting);
          if (!entry.isIntersecting) {
            setHoveredCardId(null);
            setScrollActiveId(null);
            visibilityMapRef.current.clear();
          }
        }
      },
      { threshold: 0.02 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleCardVisibilityChange = useCallback(
    (serviceId: string, ratio: number, isIntersecting: boolean) => {
      if (isIntersecting && ratio >= 0.55) {
        visibilityMapRef.current.set(serviceId, ratio);
      } else {
        visibilityMapRef.current.delete(serviceId);
      }

      // Prefer the frontmost/latest visible stacked card meeting >= 55% visibility
      let nextActive: string | null = null;
      for (const svc of SERVICES) {
        if (visibilityMapRef.current.has(svc.id)) {
          nextActive = svc.id;
        }
      }
      setScrollActiveId(nextActive);
    },
    [],
  );

  const activeCardId = sectionInView ? (hoveredCardId ?? scrollActiveId) : null;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#F5F6F8] py-14 text-[#0F172A] lg:py-20"
    >
      <div className="container-editorial">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12 lg:pb-12">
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

        {/* Vertical 6-Card Sticky Stacked Deck (No overflow-hidden ancestors!) */}
        <div ref={deckRef} onMouseLeave={() => setHoveredCardId(null)} className="space-y-6 pb-4">
          {SERVICES.map((service, idx) => (
            <StackedServiceCard
              key={service.id}
              service={service}
              index={idx}
              totalCards={SERVICES.length}
              deckProgress={deckProgress}
              isActive={activeCardId === service.id}
              onActivate={() => setHoveredCardId(service.id)}
              onDeactivate={() => {
                setHoveredCardId((prev) => (prev === service.id ? null : prev));
              }}
              onQuoteService={onQuoteService}
              onVisibilityChange={handleCardVisibilityChange}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
