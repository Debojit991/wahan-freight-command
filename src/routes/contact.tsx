import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, CheckCircle2, MapPin } from "lucide-react";
import { NETWORK_HUBS, type QuotePrefillPayload } from "@/data/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileActionDock } from "@/components/layout/MobileActionDock";
import { QuoteContactHub } from "@/components/sections/QuoteContactHub";
import { TrackingDrawer } from "@/components/overlays/TrackingDrawer";
import { MaskedHeading, RevealBlock } from "@/components/motion/MotionPrimitives";

export interface ContactSearchParams {
  origin?: string;
  destination?: string;
  service?: string;
  notes?: string;
  focus?: string;
}

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearchParams => {
    const origin = typeof search["origin"] === "string" ? search["origin"].trim() : undefined;
    const destination =
      typeof search["destination"] === "string" ? search["destination"].trim() : undefined;
    const service = typeof search["service"] === "string" ? search["service"].trim() : undefined;
    const notes = typeof search["notes"] === "string" ? search["notes"].trim() : undefined;
    const focus = typeof search["focus"] === "string" ? search["focus"].trim() : undefined;

    return {
      ...(origin ? { origin } : {}),
      ...(destination ? { destination } : {}),
      ...(service ? { service } : {}),
      ...(notes ? { notes } : {}),
      ...(focus ? { focus } : {}),
    };
  },
  component: ContactPage,
});

const REGIONAL_DESKS = NETWORK_HUBS.filter((hub) =>
  ["kolkata", "delhi", "mumbai", "bengaluru"].includes(hub.id),
);

function ContactPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();

  const [trackingDrawerOpen, setTrackingDrawerOpen] = useState(false);
  const [activeTrackingId, setActiveTrackingId] = useState("WHN-KOL-84920");
  const [prefilledQuote, setPrefilledQuote] = useState<QuotePrefillPayload>(() => ({
    ...(search.origin ? { origin: search.origin } : {}),
    ...(search.destination ? { destination: search.destination } : {}),
    ...(search.service ? { serviceId: search.service } : {}),
    ...(search.notes ? { notes: search.notes } : {}),
    triggerCount: search.origin || search.destination || search.service || search.notes ? 1 : 0,
  }));

  useEffect(() => {
    if (!search.origin && !search.destination && !search.service && !search.notes) return;
    setPrefilledQuote((prev) => ({
      ...(search.origin ? { origin: search.origin } : {}),
      ...(search.destination ? { destination: search.destination } : {}),
      ...(search.service ? { serviceId: search.service } : {}),
      ...(search.notes ? { notes: search.notes } : {}),
      triggerCount: prev.triggerCount + 1,
    }));
  }, [search.origin, search.destination, search.service, search.notes]);

  const scrollToForm = (patch?: Partial<Omit<QuotePrefillPayload, "triggerCount">>) => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
    if (patch) {
      setPrefilledQuote((prev) => ({
        ...patch,
        triggerCount: prev.triggerCount + 1,
      }));
    }
    if (typeof window === "undefined") return;
    window.requestAnimationFrame(() => {
      const isMobileOrTablet = window.innerWidth < 1024;
      const target = isMobileOrTablet
        ? (document.getElementById("rfq-form-card") ?? document.getElementById("quote-form"))
        : (document.getElementById("quote-form") ?? document.getElementById("rfq-form-card"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  // Auto-scroll smoothly directly to the Structured Lane & 3PL Inquiry form (on mobile, skip stacked ledger)
  useEffect(() => {
    const shouldFocusForm = Boolean(
      search.origin ||
      search.destination ||
      search.service ||
      search.notes ||
      search.focus === "form",
    );
    if (!shouldFocusForm || typeof window === "undefined") return;

    const timer = window.setTimeout(() => {
      const isMobileOrTablet = window.innerWidth < 1024;
      const target = isMobileOrTablet
        ? (document.getElementById("rfq-form-card") ?? document.getElementById("quote-form"))
        : (document.getElementById("quote-form") ?? document.getElementById("rfq-form-card"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 180);

    return () => window.clearTimeout(timer);
  }, [search.origin, search.destination, search.service, search.notes, search.focus]);

  const handleOpenTracker = (shipmentId?: string) => {
    if (shipmentId && shipmentId.trim().length > 0) {
      setActiveTrackingId(shipmentId.trim().toUpperCase());
    }
    setTrackingDrawerOpen(true);
  };

  const navigateHomeSection = (sectionId?: string) => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
    if (sectionId) {
      void navigate({ to: "/", hash: sectionId });
    } else {
      void navigate({ to: "/" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0F172A] selection:bg-[#D9381E] selection:text-white">
        <Navbar
          activePage="contact"
          onOpenTracker={handleOpenTracker}
          onRequestQuote={() => scrollToForm()}
          onNavigateHome={() => navigateHomeSection()}
          onNavigateSection={(id) => navigateHomeSection(id)}
          onNavigateContact={() => scrollToForm()}
        />

        <main className="pb-20 md:pb-0">
          {/* Dedicated Contact Page Banner */}
          <section
            id="top"
            className="border-b border-white/10 bg-[#0B1220] pt-24 pb-10 text-white sm:pt-28 sm:pb-12"
          >
            <div className="container-editorial">
              <RevealBlock immediate yOffset={8}>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-300 uppercase transition-colors hover:text-[#F15A3F]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Back to Operations Overview</span>
                </Link>
              </RevealBlock>

              <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <RevealBlock immediate delay={0.04} yOffset={10}>
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#F15A3F] uppercase">
                      Enterprise Contact &amp; Freight Dispatch
                    </p>
                  </RevealBlock>
                  <MaskedHeading
                    as="h1"
                    immediate
                    delay={0.08}
                    lines={["Get a Custom Freight Rate", "or 3PL Engineering Proposal."]}
                    className="font-display mt-3 text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.05] font-bold tracking-[-0.03em] text-white"
                  />
                </div>

                <div className="lg:col-span-4">
                  <RevealBlock immediate delay={0.14} yOffset={10}>
                    <div className="space-y-2 rounded-xl border border-white/12 bg-[#131C2E] p-4 sm:p-5">
                      {[
                        "Structured lane quotes issued in 4 hours",
                        "Dedicated WMS, FTL & Railway CFA desks",
                        "24/7 GPS Control Tower escalation",
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 text-xs text-slate-200"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#16A34A]"
                            strokeWidth={2}
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </RevealBlock>
                </div>
              </div>
            </div>
          </section>

          {/* Full Direct Contact Ledger + Structured Freight RFQ Section */}
          <QuoteContactHub prefill={prefilledQuote} />

          {/* Pan-India Regional Dispatch Desks */}
          <section className="border-t border-slate-200 bg-white py-12 lg:py-16">
            <div className="container-editorial">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#D9381E] uppercase">
                    Regional Dispatch Nodes
                  </p>
                  <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#0B1220]">
                    Anchor Hubs Ready for Lane Staging
                  </h2>
                </div>
                <p className="max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
                  Select a command hub below to pre-fill it as your Origin City in the RFQ form
                  above.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {REGIONAL_DESKS.map((hub) => (
                  <div
                    key={hub.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F5F6F8] p-5 transition-colors hover:border-[#D9381E]/45"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9381E]">
                          <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
                          {hub.region}
                        </span>
                        <span className="tabular-nums text-[11px] font-medium text-slate-500">
                          {hub.dispatchSla}
                        </span>
                      </div>
                      <h3 className="font-display mt-2.5 text-lg font-bold text-[#0B1220]">
                        {hub.city}
                        {hub.isPrimaryHQ ? " (HQ)" : ""}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {hub.capabilities}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToForm({ origin: hub.city })}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 border-t border-slate-200 pt-3 text-xs font-semibold text-[#0B1220] transition-colors hover:text-[#D9381E]"
                    >
                      <span>Quote from {hub.city}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer
          onSelectService={(serviceId) => scrollToForm({ serviceId })}
          onSelectVertical={() => navigateHomeSection("industries")}
          onNavigateSection={(id) => navigateHomeSection(id)}
          onNavigateHome={() => navigateHomeSection()}
          onRequestQuote={() => scrollToForm()}
        />

        <MobileActionDock
          onOpenTracker={() => handleOpenTracker()}
          onRequestQuote={() => scrollToForm()}
        />

        <TrackingDrawer
          open={trackingDrawerOpen}
          initialTrackingId={activeTrackingId}
          onClose={() => setTrackingDrawerOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
