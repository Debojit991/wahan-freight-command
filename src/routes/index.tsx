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

  const scrollToQuoteHub = () => {
    const el = document.getElementById("quote-hub");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenTracker = (shipmentId?: string) => {
    if (shipmentId && shipmentId.trim().length > 0) {
      setActiveTrackingId(shipmentId.trim().toUpperCase());
    }
    setTrackingDrawerOpen(true);
  };

  const handleQuoteService = (serviceId: string, notes?: string) => {
    setPrefilledQuote((prev) => ({
      serviceId,
      ...(notes ? { notes } : {}),
      triggerCount: prev.triggerCount + 1,
    }));
    scrollToQuoteHub();
  };

  const handleShipFromCity = (city: string) => {
    setPrefilledQuote((prev) => ({
      origin: city,
      triggerCount: prev.triggerCount + 1,
    }));
    scrollToQuoteHub();
  };

  const handleQuickRateSubmit = (payload: Omit<QuotePrefillPayload, "triggerCount">) => {
    setPrefilledQuote((prev) => ({
      ...payload,
      triggerCount: prev.triggerCount + 1,
    }));
    scrollToQuoteHub();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white pb-16 text-[#0F172A] selection:bg-[#D9381E] selection:text-white md:pb-0">
        <Navbar onOpenTracker={handleOpenTracker} onRequestQuote={scrollToQuoteHub} />

        <main>
          <HeroCommand onQuickRateSubmit={handleQuickRateSubmit} />
          <TelemetryStrip />
          <ServicesShowcase onQuoteService={(serviceId) => handleQuoteService(serviceId)} />
          <WahanEdge />
          <ExecutionProtocol />
          <NetworkMatrix onShipFromCity={handleShipFromCity} />
          <IndustriesSection
            activeVerticalId={activeVerticalId}
            onSelectVertical={setActiveVerticalId}
            onPlanLane={(serviceId, note) => handleQuoteService(serviceId, note)}
          />
          <QuoteContactHub prefill={prefilledQuote} />
        </main>

        <Footer
          onSelectService={(serviceId) => handleQuoteService(serviceId)}
          onSelectVertical={setActiveVerticalId}
        />

        <MobileActionDock
          onOpenTracker={() => handleOpenTracker()}
          onRequestQuote={scrollToQuoteHub}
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
