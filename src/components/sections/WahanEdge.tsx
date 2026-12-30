import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { WAHAN_EDGE } from "@/data/siteConfig";
import { EASE_EDITORIAL, MaskedHeading, RevealBlock } from "@/components/motion/MotionPrimitives";

export function WahanEdge() {
  const [statementTab, setStatementTab] = useState<"vision" | "mission">("vision");
  const [openPillars, setOpenPillars] = useState<string[]>([WAHAN_EDGE.pillars[0]!.id]);

  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const lastTierRef = useRef<number>(0);

  const { scrollYProgress: photoProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(photoProgress, [0, 1], [-15, 15]);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 70%"],
  });

  // Open 02 & 03 as user scrolls down; close them when scrolling back up
  useMotionValueEvent(sectionProgress, "change", (latest) => {
    const nextTier = latest >= 0.52 ? 2 : latest >= 0.24 ? 1 : 0;
    if (nextTier === lastTierRef.current) return;
    lastTierRef.current = nextTier;

    const firstId = WAHAN_EDGE.pillars[0]!.id;
    const secondId = WAHAN_EDGE.pillars[1]!.id;
    const thirdId = WAHAN_EDGE.pillars[2]!.id;

    if (nextTier === 0) {
      setOpenPillars([firstId]);
    } else if (nextTier === 1) {
      setOpenPillars([firstId, secondId]);
    } else {
      setOpenPillars([firstId, secondId, thirdId]);
    }
  });

  const togglePillar = (pillarId: string) => {
    setOpenPillars((prev) =>
      prev.includes(pillarId) ? prev.filter((id) => id !== pillarId) : [...prev, pillarId],
    );
  };

  return (
    <section
      id="wahan-edge"
      ref={sectionRef}
      className="border-y border-slate-200 bg-white py-14 text-[#0F172A] lg:py-20"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Cols: Warehouse Photo Card Tightly Matched to Accordion Height */}
          <div className="lg:col-span-5">
            <div
              ref={imageWrapRef}
              className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-xl border border-slate-200 bg-[#0B1220] lg:h-full lg:min-h-[460px]"
            >
              <motion.img
                src="/images/service-warehouse.webp"
                alt="High-bay racked logistics fulfillment aisle"
                style={{ y: photoY, scale: 1.09 }}
                className="absolute inset-0 z-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/55 to-transparent"
              />
              <div className="relative z-10 p-8 text-white">
                <p className="text-xs font-semibold tracking-wider text-[#F15A3F] uppercase">
                  Pan-India Execution
                </p>
                <p className="font-display mt-1.5 text-xl font-bold sm:text-2xl">
                  Built for Indian Enterprise Scale
                </p>
                <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-slate-200/90">
                  Multi-user fulfillment centers, rail sidings, and 24/7 control rooms built for
                  dependable daily dispatch.
                </p>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Vision/Mission Switcher + Scroll-Driven 3-Pillar Accordion */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <RevealBlock yOffset={10}>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#D9381E] uppercase">
                  {WAHAN_EDGE.eyebrow}
                </p>
              </RevealBlock>

              <MaskedHeading
                as="h2"
                lines={[WAHAN_EDGE.headline]}
                className="font-display mt-2.5 text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.025em] text-[#0B1220]"
              />

              <RevealBlock delay={0.08} yOffset={10}>
                <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                  {WAHAN_EDGE.intro}
                </p>
              </RevealBlock>

              {/* Vision / Mission Toggle with layoutId Underline */}
              <div className="mt-6 rounded-xl border border-slate-200 bg-[#F5F6F8] p-5">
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

                <div className="mt-3.5 min-h-[48px]">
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

            {/* Interactive & Scroll-Driven 3-Pillar Accordion */}
            <div className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {WAHAN_EDGE.pillars.map((pillar) => {
                const isOpen = openPillars.includes(pillar.id);

                return (
                  <div key={pillar.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => togglePillar(pillar.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`tabular-nums text-sm font-bold transition-colors ${
                            isOpen ? "text-[#D9381E]" : "text-slate-400"
                          }`}
                        >
                          {pillar.index}
                        </span>
                        <h3 className="font-display text-base font-bold text-[#0B1220] sm:text-lg">
                          {pillar.title}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#D9381E]" : ""
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pl-12">
                            <p className="text-sm leading-relaxed text-slate-600">
                              {pillar.summary}
                            </p>
                            <ul className="mt-3 space-y-1.5">
                              {pillar.points.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-2.5 text-sm text-slate-800"
                                >
                                  <Check
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D9381E]"
                                    strokeWidth={2}
                                  />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
