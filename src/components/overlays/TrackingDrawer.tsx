import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, ExternalLink, MapPin, Search, Truck, X } from "lucide-react";
import { BRAND_INFO, SAMPLE_SHIPMENTS, type SampleShipment } from "@/data/siteConfig";
import { EASE_EDITORIAL } from "@/components/motion/MotionPrimitives";

interface TrackingDrawerProps {
  open: boolean;
  initialTrackingId: string;
  onClose: () => void;
}

export function TrackingDrawer({ open, initialTrackingId, onClose }: TrackingDrawerProps) {
  const [query, setQuery] = useState(initialTrackingId || SAMPLE_SHIPMENTS[0]!.id);
  const [activeShipment, setActiveShipment] = useState<SampleShipment>(SAMPLE_SHIPMENTS[0]!);
  const [notFoundNotice, setNotFoundNotice] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const trimmed = initialTrackingId.trim().toUpperCase();
    if (trimmed) {
      setQuery(trimmed);
      const matched = SAMPLE_SHIPMENTS.find((s) => s.id === trimmed);
      if (matched) {
        setActiveShipment(matched);
        setNotFoundNotice(false);
      } else {
        setActiveShipment({
          ...SAMPLE_SHIPMENTS[0]!,
          id: trimmed,
        });
        setNotFoundNotice(true);
      }
    } else {
      setQuery(SAMPLE_SHIPMENTS[0]!.id);
      setActiveShipment(SAMPLE_SHIPMENTS[0]!);
      setNotFoundNotice(false);
    }
  }, [open, initialTrackingId]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0]!;
        const last = focusable[focusable.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = query.trim().toUpperCase();
    if (!normalized) return;

    const found = SAMPLE_SHIPMENTS.find((item) => item.id === normalized);
    if (found) {
      setActiveShipment(found);
      setNotFoundNotice(false);
    } else {
      setActiveShipment({
        ...SAMPLE_SHIPMENTS[0]!,
        id: normalized,
      });
      setNotFoundNotice(true);
    }
  };

  const selectSample = (sample: SampleShipment) => {
    setQuery(sample.id);
    setActiveShipment(sample);
    setNotFoundNotice(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="tracking-drawer-backdrop"
          className="fixed inset-0 z-50 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Live Freight Telemetry Drawer"
        >
          <div className="absolute inset-0 bg-[#0B1220]/70 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            ref={drawerRef}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-white/15 bg-[#0B1220] text-white"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#131C2E] px-6 py-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/wahan-logo-dark.png"
                  alt={BRAND_INFO.name}
                  className="h-7 w-auto object-contain"
                />
                <span className="h-4 w-px bg-white/15" aria-hidden="true" />
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                <span className="font-display text-sm font-bold text-white">Tracker</span>
                <span className="rounded-md bg-[#D9381E]/20 px-2 py-0.5 text-[10px] font-semibold text-[#F15A3F]">
                  DEMO PREVIEW
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close tracking drawer"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-white/40 hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Search & Mode Switcher */}
            <div className="border-b border-white/10 px-6 py-4">
              <form onSubmit={handleLookup} className="flex gap-2">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                    strokeWidth={1.5}
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter Consignment / LR ID"
                    aria-label="Consignment or LR ID"
                    className="tabular-nums h-10 w-full rounded-lg border border-white/15 bg-[#131C2E] pr-3 pl-9 text-sm font-medium text-white uppercase placeholder:normal-case placeholder:text-slate-400 focus:border-[#D9381E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="cursor-pointer rounded-lg bg-[#D9381E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B92D16]"
                >
                  Track
                </button>
              </form>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400">Sample Modes:</span>
                {SAMPLE_SHIPMENTS.map((sample) => {
                  const isSelected = activeShipment.id === sample.id && !notFoundNotice;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => selectSample(sample)}
                      className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs transition-colors ${
                        isSelected
                          ? "border-[#D9381E] bg-[#D9381E]/20 text-white"
                          : "border-white/15 bg-[#131C2E] text-slate-300 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      <span className="tabular-nums font-semibold">{sample.id}</span>
                      <span className="ml-1.5 text-slate-400">({sample.modeBadge})</span>
                    </button>
                  );
                })}
              </div>

              {notFoundNotice && (
                <p className="mt-3 rounded-lg border border-[#D9381E]/40 bg-[#131C2E] px-3 py-2 text-xs text-slate-300">
                  Previewing simulated tracking for{" "}
                  <span className="tabular-nums font-semibold text-white">{activeShipment.id}</span>
                  . Live client LR lookups open in the Wahan TMS portal.
                </p>
              )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="rounded-xl border border-white/12 bg-[#131C2E] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <span className="text-xs text-slate-400">{activeShipment.mode}</span>
                    <h2 className="tabular-nums mt-1 text-xl font-bold text-white">
                      {activeShipment.id}
                    </h2>
                  </div>
                  <span className="rounded-md bg-[#16A34A]/20 px-2.5 py-1 text-xs font-semibold text-[#4ADE80]">
                    {activeShipment.currentStatus}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <span className="text-xs text-slate-400">Route</span>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {activeShipment.origin} → {activeShipment.destination}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400">Estimated Arrival</span>
                    <p className="tabular-nums mt-0.5 text-sm font-semibold text-white">
                      {activeShipment.eta}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 border-t border-white/10 pt-3">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-slate-300">Route Completion</span>
                    <span className="tabular-nums font-semibold text-[#F15A3F]">
                      {activeShipment.progressPercent}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      key={`${activeShipment.id}-${activeShipment.progressPercent}`}
                      className="h-full w-full origin-left rounded-full bg-[#D9381E]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: activeShipment.progressPercent / 100 }}
                      transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
                    />
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="mt-6">
                <p className="mb-4 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Transit Checkpoints
                </p>

                <ol className="relative space-y-3.5 border-l border-white/15 pl-5">
                  {activeShipment.milestones.map((milestone, idx) => {
                    const isCompleted = milestone.status === "completed";
                    const isActive = milestone.status === "active";

                    return (
                      <motion.li
                        key={`${activeShipment.id}-${milestone.id}`}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: idx * 0.06,
                          ease: EASE_EDITORIAL,
                        }}
                        className={`relative rounded-xl border p-3.5 ${
                          isActive
                            ? "border-[#D9381E]/60 bg-[#131C2E]"
                            : "border-white/10 bg-[#131C2E]/60"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-4 -left-[25px] h-2.5 w-2.5 rounded-full border ${
                            isActive
                              ? "border-[#D9381E] bg-[#D9381E] ring-4 ring-[#D9381E]/25"
                              : isCompleted
                                ? "border-[#16A34A] bg-[#16A34A]"
                                : "border-white/30 bg-[#0B1220]"
                          }`}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {isCompleted ? (
                              <CheckCircle2
                                className="h-3.5 w-3.5 text-[#16A34A]"
                                strokeWidth={1.75}
                              />
                            ) : isActive ? (
                              <Truck className="h-3.5 w-3.5 text-[#F15A3F]" strokeWidth={1.75} />
                            ) : (
                              <Clock className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.5} />
                            )}
                            <h3 className="font-display text-sm font-bold text-white">
                              {milestone.stage}
                            </h3>
                          </div>
                          <span
                            className={`tabular-nums text-xs ${
                              isActive ? "font-semibold text-[#F15A3F]" : "text-slate-400"
                            }`}
                          >
                            {milestone.timestamp}
                          </span>
                        </div>

                        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-300">
                          <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.5} />
                          <span>{milestone.location}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{milestone.detail}</p>
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#131C2E] px-6 py-4">
              <span className="tabular-nums text-xs text-slate-400">
                {activeShipment.vehicleRef}
              </span>
              <a
                href={`${BRAND_INFO.portalUrl}?id=${encodeURIComponent(activeShipment.id)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#D9381E]"
              >
                <span>Client TMS Portal</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
