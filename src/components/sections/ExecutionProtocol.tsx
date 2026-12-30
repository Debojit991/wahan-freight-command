import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { CheckCircle2, MapPin, Navigation, ScanBarcode, ShieldCheck } from "lucide-react";
import { EXECUTION_STAGES } from "@/data/siteConfig";
import { EASE_EDITORIAL, MaskedHeading, RevealBlock } from "@/components/motion/MotionPrimitives";

export function ExecutionProtocol() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Scroll-scrubbed progress across the 300vh sticky track on desktop
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const scrollRail = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextStep = latest >= 0.75 ? 3 : latest >= 0.5 ? 2 : latest >= 0.25 ? 1 : 0;
    setActiveIndex((prev) => (prev === nextStep ? prev : nextStep));
  });

  const handleStepClick = (idx: number) => {
    setActiveIndex(idx);

    if (typeof window === "undefined" || window.innerWidth < 1024 || !sectionRef.current) {
      return;
    }

    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const totalScrollable = Math.max(sectionRef.current.offsetHeight - window.innerHeight, 0);
    if (totalScrollable <= 0) return;

    const targetFraction = (idx + 0.12) / EXECUTION_STAGES.length;
    const targetY = sectionTop + totalScrollable * targetFraction;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="protocol"
      ref={sectionRef}
      className="relative scroll-mt-24 bg-[#0B1220] text-white lg:h-[300vh]"
    >
      {/* Sticky Pinned Container on Desktop (offset below 76px fixed navbar) */}
      <div className="flex items-center overflow-x-clip py-10 lg:sticky lg:top-[76px] lg:min-h-[calc(100vh-76px)] lg:py-12">
        <div className="container-editorial">
          {/* Header */}
          <div className="grid grid-cols-1 items-end gap-6 border-b border-white/12 pb-6 lg:grid-cols-12 lg:pb-8">
            <div className="lg:col-span-7">
              <RevealBlock yOffset={10}>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#F15A3F] uppercase">
                  How Freight Moves
                </p>
              </RevealBlock>
              <MaskedHeading
                as="h2"
                lines={["Four Checkpoints From", "Indent to Verified Delivery."]}
                className="font-display mt-2 text-[clamp(1.85rem,3.4vw,2.85rem)] leading-[1.06] font-bold tracking-[-0.025em] text-white"
              />
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <RevealBlock delay={0.08} yOffset={10}>
                <p className="max-w-[46ch] text-sm leading-relaxed text-slate-300 sm:text-base">
                  Every consignment follows a transparent four-step workflow backed by dock
                  scanning, GPS corridor alerts, and digital proof of delivery.
                </p>
              </RevealBlock>
            </div>
          </div>

          {/* 2-Column Interactive Scroll-Driven Showcase */}
          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left 5 Cols: Scroll-Linked Rail + 4 Checkpoints */}
            <div className="relative pl-6 lg:col-span-5">
              <div aria-hidden="true" className="absolute inset-y-2 left-0 w-px bg-white/15">
                <motion.div
                  className="h-full w-full origin-top bg-[#D9381E] shadow-[0_0_10px_rgba(217,56,30,0.65)]"
                  style={{ scaleY: scrollRail }}
                />
              </div>

              <div className="space-y-3">
                {EXECUTION_STAGES.map((stage, idx) => {
                  const isActive = idx === activeIndex;

                  return (
                    <button
                      key={stage.index}
                      type="button"
                      onClick={() => handleStepClick(idx)}
                      className={`relative block w-full cursor-pointer rounded-xl border p-4 text-left transition-all duration-200 sm:p-5 ${
                        isActive
                          ? "border-[#D9381E]/65 bg-[#131C2E] shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
                          : "border-white/8 bg-transparent opacity-55 hover:opacity-90"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-6 -left-[29px] h-2.5 w-2.5 rounded-full border transition-colors ${
                          isActive
                            ? "border-[#D9381E] bg-[#D9381E]"
                            : idx < activeIndex
                              ? "border-[#D9381E] bg-[#0B1220]"
                              : "border-white/30 bg-[#0B1220]"
                        }`}
                      />

                      <div className="flex items-center gap-3">
                        <span className="tabular-nums text-xs font-bold text-[#F15A3F]">
                          {stage.index}
                        </span>
                        <h3 className="font-display text-lg font-bold text-white">{stage.title}</h3>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: "auto", marginTop: 8 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                            className="overflow-hidden text-sm leading-relaxed text-slate-300"
                          >
                            {stage.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 7 Cols: Morphing Live Telemetry Preview Card */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/15 bg-[#131C2E] p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#16A34A] ring-4 ring-[#16A34A]/20" />
                    <span className="text-sm font-semibold text-white">
                      Live Dispatch Visibility
                    </span>
                  </div>
                  <span className="tabular-nums rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300">
                    Step 0{activeIndex + 1} of 04
                  </span>
                </div>

                <div className="mt-6 min-h-[290px]">
                  <AnimatePresence mode="wait">
                    {activeIndex === 0 && (
                      <motion.div
                        key="ops-01"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B1220] p-5">
                          <div>
                            <span className="text-xs text-slate-400">Indent Confirmation</span>
                            <p className="tabular-nums mt-1 text-lg font-bold text-white">
                              WHN-IND-2026-4410
                            </p>
                          </div>
                          <span className="rounded-md bg-[#D9381E]/20 px-3 py-1 text-xs font-semibold text-[#F15A3F]">
                            42-Hour Transit SLA
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div className="rounded-lg border border-white/10 bg-[#0B1220] p-4">
                            <span className="text-xs text-slate-400">Origin Hub</span>
                            <p className="font-display mt-1 text-base font-bold text-white">
                              Kolkata (Dankuni Park)
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400">Dock 04 · 06:00 IST</p>
                          </div>
                          <div className="rounded-lg border border-white/10 bg-[#0B1220] p-4">
                            <span className="text-xs text-slate-400">Destination Hub</span>
                            <p className="font-display mt-1 text-base font-bold text-white">
                              Delhi NCR (Bilaspur)
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400">
                              Bay 11 · Scheduled Arrival
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 rounded-lg border border-white/10 bg-[#0B1220] p-4">
                          <div>
                            <span className="text-xs text-slate-400">Fleet Type</span>
                            <p className="mt-1 text-sm font-semibold text-white">
                              32ft MXL Container
                            </p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400">Booked Load</span>
                            <p className="tabular-nums mt-1 text-sm font-semibold text-white">
                              14.2 MT
                            </p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400">Route</span>
                            <p className="mt-1 text-sm font-semibold text-white">NH-19 Trunk</p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeIndex === 1 && (
                      <motion.div
                        key="ops-02"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#0B1220] p-5">
                          <div className="flex items-center gap-3">
                            <ScanBarcode className="h-6 w-6 text-[#D9381E]" strokeWidth={1.5} />
                            <div>
                              <span className="text-xs text-slate-400">Digital LR Issued</span>
                              <p className="tabular-nums mt-0.5 text-lg font-bold text-white">
                                WHN-84920-DNK
                              </p>
                            </div>
                          </div>
                          <span className="rounded-md bg-[#16A34A]/20 px-3 py-1 text-xs font-semibold text-[#4ADE80]">
                            Gate-Out Cleared
                          </span>
                        </div>

                        <div className="rounded-lg border border-white/10 bg-[#0B1220] p-5">
                          <div className="flex h-12 items-stretch justify-between gap-1 opacity-85">
                            {[3, 1, 2, 4, 1, 2, 3, 1, 1, 3, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2].map(
                              (w, idx) => (
                                <span
                                  key={idx}
                                  className="rounded-[1px] bg-white/80"
                                  style={{ width: `${w * 3}px` }}
                                />
                              ),
                            )}
                          </div>
                          <p className="tabular-nums mt-2.5 text-center text-xs tracking-[0.22em] text-slate-400">
                            WHN-84920-DNK-2026
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-4 rounded-lg border border-white/10 bg-[#0B1220] p-4">
                          <div>
                            <span className="text-xs text-slate-400">Pallet Scan</span>
                            <p className="tabular-nums mt-1 text-sm font-semibold text-[#4ADE80]">
                              42 / 42 Verified
                            </p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400">Seal Number</span>
                            <p className="tabular-nums mt-1 text-sm font-semibold text-white">
                              #SL-88412
                            </p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400">Gross Weight</span>
                            <p className="tabular-nums mt-1 text-sm font-semibold text-white">
                              14,210 kg
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeIndex === 2 && (
                      <motion.div
                        key="ops-03"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                        className="space-y-4"
                      >
                        <div className="rounded-lg border border-white/10 bg-[#0B1220] p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Navigation className="h-4 w-4 text-[#D9381E]" strokeWidth={1.5} />
                              <span className="text-sm font-bold text-white">
                                Kolkata → Delhi NCR
                              </span>
                            </div>
                            <span className="tabular-nums text-xs font-semibold text-[#F15A3F]">
                              72% Complete
                            </span>
                          </div>

                          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              className="h-full w-full origin-left rounded-full bg-[#D9381E]"
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 0.72 }}
                              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                            />
                          </div>

                          <div className="mt-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-3">
                            <div>
                              <span className="text-slate-400">Current Location</span>
                              <p className="mt-1 font-semibold text-white">
                                Prayagraj NH-19 Bypass
                              </p>
                            </div>
                            <div>
                              <span className="text-slate-400">Security &amp; Seal</span>
                              <p className="mt-1 font-semibold text-[#4ADE80]">Locked · Nominal</p>
                            </div>
                            <div>
                              <span className="text-slate-400">Schedule Status</span>
                              <p className="mt-1 font-semibold text-white">On-Time SLA</p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#0B1220] p-4">
                          <span className="text-xs font-semibold text-slate-400">
                            Recent Route Checkpoints
                          </span>
                          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-xs">
                            <span className="text-slate-200">Varanasi Ring Checkpoint</span>
                            <span className="tabular-nums font-medium text-[#4ADE80]">
                              Cleared · 11:42 IST
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-white">Prayagraj Geofence Zone</span>
                            <span className="tabular-nums font-medium text-[#F15A3F]">
                              Active · 14:28 IST
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeIndex === 3 && (
                      <motion.div
                        key="ops-04"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B1220] p-5">
                          <div className="flex items-center gap-2.5">
                            <ShieldCheck className="h-5 w-5 text-[#16A34A]" strokeWidth={1.75} />
                            <div>
                              <span className="text-xs text-slate-400">
                                Consignee e-PoD Verified
                              </span>
                              <p className="tabular-nums mt-0.5 text-base font-bold text-white">
                                Delivered · 21:34 IST
                              </p>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#16A34A]/20 px-3 py-1 text-xs font-semibold text-[#4ADE80]">
                            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />
                            MIS Synced
                          </span>
                        </div>

                        <div className="rounded-lg border border-white/10 bg-[#0B1220] p-5">
                          <div className="flex items-center justify-between text-xs text-slate-400">
                            <span>Consignee Digital Signature</span>
                            <span className="tabular-nums">Receiver #09</span>
                          </div>
                          <div className="mt-3 flex h-20 items-center justify-center rounded-lg border border-dashed border-white/15 bg-[#131C2E]/60">
                            <svg
                              viewBox="0 0 260 64"
                              className="h-14 w-56"
                              fill="none"
                              aria-label="Digital consignee signature preview"
                            >
                              <motion.path
                                d="M16 46 C 32 14, 48 16, 52 44 C 56 54, 72 22, 88 28 C 98 32, 92 48, 114 38 C 134 28, 142 18, 152 40 C 160 52, 178 26, 206 34 C 222 38, 234 32, 246 30"
                                stroke="#FFFFFF"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
                              />
                            </svg>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B1220] p-4 text-xs">
                          <div className="flex items-center gap-2 text-slate-300">
                            <MapPin className="h-3.5 w-3.5 text-[#D9381E]" strokeWidth={1.75} />
                            <span className="tabular-nums">Geo-Stamp: 28.2849° N, 76.8920° E</span>
                          </div>
                          <span className="font-semibold text-[#4ADE80]">
                            Zero Shortages · Billing Ready
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
