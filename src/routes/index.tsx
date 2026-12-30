import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { INDUSTRY_VERTICALS, type QuotePrefillPayload } from "@/data/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileActionDock } from "@/components/layout/MobileActionDock";
import { HeroCommand } from "@/components/sections/HeroCommand";
import { TelemetryStrip } from "@/components/sections/TelemetryStrip";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { WahanEdge } from "@/components/sections/WahanEdge";
import { ExecutionProtocol } from "@/components/sections/ExecutionProtocol";
import { NetworkMatrix } from "@/components/sections/NetworkMatrix";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { QuoteContactHub } from "@/components/sections/QuoteContactHub";
import { TrackingDrawer } from "@/components/overlays/TrackingDrawer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [trackingDrawerOpen, setTrackingDrawerOpen] = useState(false);
  const [activeTrackingId, setActiveTrackingId] = useState("WHN-KOL-84920");
  const [activeVerticalId, setActiveVerticalId] = useState(INDUSTRY_VERTICALS[0]!.id);
  const [prefilledQuote, setPrefilledQuote] = useState<QuotePrefillPayload>({
    triggerCount: 0,
  });

  const scrollToQuote = (prefillPatch?: Partial<Omit<QuotePrefillPayload, "triggerCount">>) => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }

    if (prefillPatch) {
      setPrefilledQuote((prev) => ({
        ...prefillPatch,
        triggerCount: prev.triggerCount + 1,
      }));
    }

    if (typeof window === "undefined") return;

    window.requestAnimationFrame(() => {
      const el = document.getElementById("quote-hub");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.location.assign("/#quote-hub");
      }
    });
  };

  const handleOpenTracker = (shipmentId?: string) => {
    if (shipmentId && shipmentId.trim().length > 0) {
      setActiveTrackingId(shipmentId.trim().toUpperCase());
    }
    setTrackingDrawerOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0F172A] selection:bg-[#D9381E] selection:text-white">
        <Navbar onOpenTracker={handleOpenTracker} onRequestQuote={() => scrollToQuote()} />

        <main className="pb-24 md:pb-0">
          <HeroCommand onQuickRateSubmit={(payload) => scrollToQuote(payload)} />
          <TelemetryStrip />
          <ServicesShowcase onQuoteService={(serviceId) => scrollToQuote({ serviceId })} />
          <WahanEdge />
          <ExecutionProtocol />
          <NetworkMatrix onShipFromCity={(city) => scrollToQuote({ origin: city })} />
          <IndustriesSection
            activeVerticalId={activeVerticalId}
            onSelectVertical={setActiveVerticalId}
            onPlanLane={(serviceId, notes) => scrollToQuote({ serviceId, notes })}
          />
          <QuoteContactHub prefill={prefilledQuote} />
        </main>

        <Footer
          onSelectService={(serviceId) => scrollToQuote({ serviceId })}
          onSelectVertical={setActiveVerticalId}
        />

        <MobileActionDock
          onOpenTracker={() => handleOpenTracker()}
          onRequestQuote={() => scrollToQuote()}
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
