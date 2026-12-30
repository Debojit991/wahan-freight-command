import { motion, useReducedMotion } from "framer-motion";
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
  onQuoteService: (serviceId: string) => void;
  className?: string;
}

function BentoServiceCard({ service, index, onQuoteService, className = "" }: BentoCardProps) {
  const shouldReduce = useReducedMotion();
  const Icon = ICON_MAP[service.icon];
  const badgeLabel = SERVICE_SHORT_BADGE[service.id] ?? service.index;

  return (
    <motion.article
      initial={shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: shouldReduce ? 0 : 0.65,
        delay: shouldReduce ? 0 : index * 0.06,
        ease: EASE_EDITORIAL,
      }}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white ${className}`}
    >
      {/* Verified Local Editorial Freight Photo */}
      <img
        src={service.image}
        alt={service.imageAlt}
        loading="eager"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Rich Dark Bottom Gradient Scrim for Guaranteed Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/60 to-[#0B1220]/20"
      />

      {/* Top Category Pill & Icon */}
      <div className="relative z-10 mb-auto flex items-center justify-between p-6">
        <span className="tabular-nums rounded-md border border-white/20 bg-[#0B1220]/75 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-md">
          {badgeLabel}
        </span>
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-[#0B1220]/70 text-white backdrop-blur-md transition-colors duration-200 group-hover:border-[#D9381E] group-hover:bg-[#D9381E]">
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
            service.featured ? "max-w-lg text-sm" : "line-clamp-2 text-xs sm:text-sm"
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
            className="group/btn inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#F15A3F]"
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

      {/* Subtle Rising Bottom Accent Hairline */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left scale-x-0 bg-[#D9381E] transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
    </motion.article>
  );
}

export function ServicesShowcase({ onQuoteService }: ServicesShowcaseProps) {
  const flagshipServices = SERVICES.filter((s) => s.featured);
  const coreServices = SERVICES.filter((s) => !s.featured);

  return (
    <section id="services" className="bg-[#F5F6F8] py-14 text-[#0F172A] lg:py-20">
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

        {/* Row 1: Two Flagship Cards (h-[380px]) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {flagshipServices.map((service, idx) => (
            <BentoServiceCard
              key={service.id}
              service={service}
              index={idx}
              onQuoteService={onQuoteService}
              className="h-[360px] sm:h-[380px] lg:col-span-6"
            />
          ))}
        </div>

        {/* Row 2: Four Compact Visual Cards (h-[320px]) */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreServices.map((service, idx) => (
            <BentoServiceCard
              key={service.id}
              service={service}
              index={idx + 2}
              onQuoteService={onQuoteService}
              className="h-[310px] sm:h-[320px]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
