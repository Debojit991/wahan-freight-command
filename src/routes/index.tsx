import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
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
import { ControlTowerStrip } from "@/components/sections/ControlTowerStrip";
import { TrackingDrawer } from "@/components/overlays/TrackingDrawer";
import type { ContactSearchParams } from "@/routes/contact";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const [trackingDrawerOpen, setTrackingDrawerOpen] = useState(false);
  const [activeTrackingId, setActiveTrackingId] = useState("WHN-KOL-84920");
  const [activeVerticalId, setActiveVerticalId] = useState(INDUSTRY_VERTICALS[0]!.id);

  // Redirect all "Get Rate" / "Get a Quote" / pre-fill actions cleanly to the dedicated /contact page
  const redirectToContact = (patch?: Partial<Omit<QuotePrefillPayload, "triggerCount">>) => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }

    const search: ContactSearchParams = {
      ...(patch?.origin ? { origin: patch.origin } : {}),
      ...(patch?.destination ? { destination: patch.destination } : {}),
      ...(patch?.serviceId ? { service: patch.serviceId } : {}),
      ...(patch?.notes ? { notes: patch.notes } : {}),
    };

    void navigate({ to: "/contact", search });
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
        <Navbar
          activePage="home"
          onOpenTracker={handleOpenTracker}
          onRequestQuote={() => redirectToContact()}
          onNavigateContact={() => redirectToContact()}
        />

        <main className="pb-24 md:pb-0">
          <HeroCommand onQuickRateSubmit={(payload) => redirectToContact(payload)} />
          <TelemetryStrip />
          <ServicesShowcase onQuoteService={(serviceId) => redirectToContact({ serviceId })} />
          <WahanEdge />
          <ExecutionProtocol />
          <NetworkMatrix onShipFromCity={(city) => redirectToContact({ origin: city })} />
          <IndustriesSection
            activeVerticalId={activeVerticalId}
            onSelectVertical={setActiveVerticalId}
            onPlanLane={(serviceId, notes) => redirectToContact({ serviceId, notes })}
          />
          <ControlTowerStrip onRequestQuote={() => redirectToContact()} />
        </main>

        <Footer
          onSelectService={(serviceId) => redirectToContact({ serviceId })}
          onSelectVertical={setActiveVerticalId}
          onRequestQuote={() => redirectToContact()}
        />

        <MobileActionDock
          onOpenTracker={() => handleOpenTracker()}
          onRequestQuote={() => redirectToContact()}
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
