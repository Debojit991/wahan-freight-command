import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { WAHAN_EDGE } from "@/data/siteConfig";
import {
  EASE_EDITORIAL,
  MaskedHeading,
  RevealBlock,
  VIEWPORT_ONCE,
} from "@/components/motion/MotionPrimitives";

const PILLAR_TAGS: Record<string, string> = {
  procurement: "Inbound & Rail Sidings",
  "order-wms": "SAP FIFO/FEFO WMS",
  reverse: "Returns & Audit Trails",
};

export function WahanEdge() {
  const [statementTab, setStatementTab] = useState<"vision" | "mission">("vision");

  return (
    <section
      id="wahan-edge"
      className="scroll-mt-24 border-y border-slate-200 bg-white py-12 text-[#0F172A] lg:py-[72px]"
    >
      <div className="container-editorial">
        {/* Top Row: Compact 12-Column Split (Clamped Image + Header & Vision/Mission) */}
        <div className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left 5 Cols: Smaller, Strictly Clamped Warehouse Image */}
          <div className="lg:col-span-5">
            <div className="group relative h-[240px] w-full isolate overflow-hidden rounded-xl border border-slate-200 bg-[#0B1220] [transform:translateZ(0)] lg:h-[260px]">
              <img
                src="/images/service-warehouse.webp"
                alt="High-bay racked logistics fulfillment aisle"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/50 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-[11px] font-semibold tracking-wider text-[#F15A3F] uppercase">
                  Pan-India Execution
                </p>
                <p className="font-display mt-1 text-lg font-bold sm:text-xl">
                  Built for Indian Enterprise Scale
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-200/90">
                  Fulfillment centers, rail sidings, and 24/7 control rooms built for daily
                  dispatch.
                </p>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Editorial Header + Compact Vision/Mission Bar */}
          <div className="lg:col-span-7">
            <RevealBlock yOffset={10}>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#D9381E] uppercase">
                {WAHAN_EDGE.eyebrow}
              </p>
            </RevealBlock>

            <MaskedHeading
              as="h2"
              lines={[WAHAN_EDGE.headline]}
              className="font-display mt-2 text-[clamp(1.8rem,3.2vw,2.65rem)] leading-[1.08] font-bold tracking-[-0.025em] text-[#0B1220]"
            />

            <RevealBlock delay={0.08} yOffset={10}>
              <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                {WAHAN_EDGE.intro}
              </p>
            </RevealBlock>

            {/* Compact Vision / Mission Bar */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-[#F5F6F8] p-4 sm:p-5">
              <div
                role="tablist"
                aria-label="Corporate Vision and Mission"
                className="inline-flex gap-6 border-b border-slate-200 pb-2"
              >
                {(
                  [
                    { id: "vision", label: "Our Vision" },
                    { id: "mission", label: "Our Mission" },
                  ] as const
                ).map((tab) => {
                  const isActive = statementTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setStatementTab(tab.id)}
                      className={`relative cursor-pointer pb-1.5 text-sm font-semibold transition-colors ${
                        isActive ? "text-[#0B1220]" : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {tab.label}
                      {isActive && (
                        <motion.span
                          layoutId="visionMissionUnderline"
                          transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                          className="absolute inset-x-0 -bottom-[9px] h-[2px] bg-[#D9381E]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 min-h-[44px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={statementTab}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="text-sm leading-relaxed font-medium text-slate-700"
                  >
                    {statementTab === "vision" ? WAHAN_EDGE.vision : WAHAN_EDGE.mission}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: 3-Column Pricing-Table-Style Tabular Pillar Comparison */}
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {WAHAN_EDGE.pillars.map((pillar, idx) => {
            const isFeatured = pillar.id === "order-wms";
            const bottomTag = PILLAR_TAGS[pillar.id] ?? pillar.title;

            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-xl border bg-white p-5 transition-all duration-200 hover:border-[#D9381E]/50 hover:shadow-md sm:p-6 ${
                  isFeatured ? "border-[#D9381E]/45 ring-1 ring-[#D9381E]/15" : "border-slate-200"
                }`}
              >
                {/* Top Accent Strip */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[3px] ${
                    isFeatured ? "bg-[#D9381E]" : "bg-[#0B1220]/15"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="tabular-nums text-xs font-bold tracking-wider text-[#D9381E]">
                      {pillar.index}
                    </span>
                    {isFeatured && (
                      <span className="rounded-md bg-[#D9381E]/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#D9381E] uppercase">
                        Core Engine
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-3 text-xl font-bold text-[#0B1220]">
                    {pillar.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {pillar.summary}
                  </p>

                  <div className="my-5 border-t border-slate-200" />

                  <ul className="space-y-3">
                    {pillar.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm leading-snug text-slate-800"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9381E]" strokeWidth={2} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    {bottomTag}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
