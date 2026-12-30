import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  Factory,
  Package,
  Pill,
  Radio,
  Shirt,
  ShoppingBag,
  Sprout,
} from "lucide-react";
import { INDUSTRY_VERTICALS, type IndustryVertical } from "@/data/siteConfig";
import {
  ArrowButton,
  EASE_EDITORIAL,
  MaskedHeading,
  RevealBlock,
} from "@/components/motion/MotionPrimitives";

interface IndustriesSectionProps {
  activeVerticalId: string;
  onSelectVertical: (verticalId: string) => void;
  onPlanLane: (serviceId: string, note: string) => void;
}

const VERTICAL_ICONS: Record<IndustryVertical["iconName"], typeof ShoppingBag> = {
  "shopping-bag": ShoppingBag,
  pill: Pill,
  cpu: Cpu,
  factory: Factory,
  package: Package,
  shirt: Shirt,
  radio: Radio,
  sprout: Sprout,
};

export function IndustriesSection({
  activeVerticalId,
  onSelectVertical,
  onPlanLane,
}: IndustriesSectionProps) {
  const activeVertical =
    INDUSTRY_VERTICALS.find((v) => v.id === activeVerticalId) ?? INDUSTRY_VERTICALS[0]!;
  const ActiveIcon = VERTICAL_ICONS[activeVertical.iconName];

  return (
    <section
      id="industries"
      className="scroll-mt-24 border-t border-slate-200 bg-white py-14 text-[#0F172A] lg:py-20"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RevealBlock yOffset={10}>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#D9381E] uppercase">
                Industries Served
              </p>
            </RevealBlock>
            <MaskedHeading
              as="h2"
              lines={["Tailored Execution for", "India's Core Sectors."]}
              className="font-display mt-2.5 text-[clamp(1.9rem,3.4vw,2.85rem)] leading-[1.06] font-bold tracking-[-0.025em] text-[#0B1220]"
            />
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <RevealBlock delay={0.08} yOffset={10}>
              <p className="max-w-[46ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                Select an industry vertical to review specialized warehousing, fleet, and compliance
                capabilities.
              </p>
            </RevealBlock>
          </div>
        </div>

        {/* Sleek Tabbed Bar with layoutId Pill */}
        <div
          role="tablist"
          aria-label="Industries Served"
          className="flex gap-2 overflow-x-auto pb-3"
        >
          {INDUSTRY_VERTICALS.map((vertical) => {
            const Icon = VERTICAL_ICONS[vertical.iconName];
            const isActive = vertical.id === activeVertical.id;

            return (
              <button
                key={vertical.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectVertical(vertical.id)}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-[#0B1220] text-white"
                    : "border-slate-200 bg-[#F5F6F8] text-slate-700 hover:border-slate-300 hover:text-[#0B1220]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="industryTabPill"
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="absolute inset-0 rounded-lg bg-[#0B1220]"
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 ${
                    isActive ? "text-[#F15A3F]" : "text-slate-500"
                  }`}
                  strokeWidth={1.5}
                />
                <span className="relative z-10">{vertical.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Showcase Card */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-[#F5F6F8] p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeVertical.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#D9381E]">
                  <ActiveIcon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="font-display mt-3.5 text-2xl font-bold tracking-tight text-[#0B1220] sm:text-3xl">
                  {activeVertical.label}
                </h3>
                <p className="mt-2 text-base font-medium text-slate-800">
                  {activeVertical.headline}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {activeVertical.handlingNote}
                </p>

                <div className="mt-6">
                  <ArrowButton
                    variant="signal"
                    size="md"
                    onClick={() =>
                      onPlanLane(activeVertical.recommendedServiceId, activeVertical.quoteNote)
                    }
                  >
                    Plan Lane
                  </ArrowButton>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-6">
                {activeVertical.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D9381E]"
                      strokeWidth={1.75}
                    />
                    <span className="text-sm leading-relaxed font-medium text-slate-800 sm:text-[15px]">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
