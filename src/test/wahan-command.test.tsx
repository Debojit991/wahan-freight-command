import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { MotionConfig } from "framer-motion";
import { useState } from "react";
import { INDUSTRY_VERTICALS, SERVICES, type QuotePrefillPayload } from "@/data/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { HeroCommand } from "@/components/sections/HeroCommand";
import { TelemetryStrip } from "@/components/sections/TelemetryStrip";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { WahanEdge } from "@/components/sections/WahanEdge";
import { ExecutionProtocol } from "@/components/sections/ExecutionProtocol";
import { NetworkMatrix } from "@/components/sections/NetworkMatrix";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { QuoteContactHub } from "@/components/sections/QuoteContactHub";
import { TrackingDrawer } from "@/components/overlays/TrackingDrawer";

beforeAll(() => {
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    value: MockIntersectionObserver,
  });
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    writable: true,
    value: vi.fn(),
  });
  Object.defineProperty(HTMLMediaElement.prototype, "pause", {
    writable: true,
    value: vi.fn(),
  });
  Object.defineProperty(HTMLMediaElement.prototype, "play", {
    writable: true,
    value: vi.fn().mockResolvedValue(undefined),
  });
});

function TestPageHarness() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [trackingId, setTrackingId] = useState("WHN-KOL-84920");
  const [activeVerticalId, setActiveVerticalId] = useState(INDUSTRY_VERTICALS[0]!.id);
  const [prefill, setPrefill] = useState<QuotePrefillPayload>({ triggerCount: 0 });

  return (
    <MotionConfig reducedMotion="always">
      <Navbar
        onOpenTracker={(id) => {
          if (id) setTrackingId(id);
          setDrawerOpen(true);
        }}
        onRequestQuote={() => {}}
      />
      <HeroCommand
        onQuickRateSubmit={(payload) => {
          setPrefill((prev) => ({
            ...payload,
            triggerCount: prev.triggerCount + 1,
          }));
        }}
      />
      <TelemetryStrip />
      <ServicesShowcase
        onQuoteService={(serviceId) => {
          setPrefill((prev) => ({
            serviceId,
            triggerCount: prev.triggerCount + 1,
          }));
        }}
      />
      <WahanEdge />
      <ExecutionProtocol />
      <NetworkMatrix
        onShipFromCity={(city) => {
          setPrefill((prev) => ({
            origin: city,
            triggerCount: prev.triggerCount + 1,
          }));
        }}
      />
      <IndustriesSection
        activeVerticalId={activeVerticalId}
        onSelectVertical={setActiveVerticalId}
        onPlanLane={(serviceId, notes) => {
          setPrefill((prev) => ({
            serviceId,
            notes,
            triggerCount: prev.triggerCount + 1,
          }));
        }}
      />
      <QuoteContactHub prefill={prefill} />
      <TrackingDrawer
        open={drawerOpen}
        initialTrackingId={trackingId}
        onClose={() => setDrawerOpen(false)}
      />
    </MotionConfig>
  );
}

describe("Wahan India Logistics polished flagship flows", () => {
  it("renders static 24/7 KPI, omits hero Track Consignment & Pause Motion, and opens TrackingDrawer from Navbar", async () => {
    render(<TestPageHarness />);

    expect(screen.getByText("24/7")).toBeInTheDocument();
    expect(screen.getByLabelText("Live 24/7 status")).toBeInTheDocument();
    expect(screen.queryByRole("tab", { name: "Track Consignment" })).not.toBeInTheDocument();
    expect(screen.queryByText(/Pause Motion/i)).not.toBeInTheDocument();

    const trackButtons = screen.getAllByRole("button", { name: "Track" });
    fireEvent.click(trackButtons[0]!);

    expect(
      await screen.findByRole("dialog", { name: /Live Freight Telemetry Drawer/i }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /WHN-DEL-31044/i }));
    expect(screen.getAllByText(/Hyderabad Pharma Zone/i).length).toBeGreaterThan(0);

    fireEvent.keyDown(window, { key: "Escape" });

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /Live Freight Telemetry Drawer/i }),
      ).not.toBeInTheDocument();
    });
  }, 15000);

  it("pre-fills QuoteContactHub from Hero Quick Quote and Bento Service cards", async () => {
    render(<TestPageHarness />);

    fireEvent.change(document.getElementById("quick-origin")!, {
      target: { value: "Guwahati" },
    });
    fireEvent.change(document.getElementById("quick-destination")!, {
      target: { value: "Mumbai" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Get Rate/i }));

    await waitFor(() => {
      const rfqOrigin = document.getElementById("rfq-origin") as HTMLInputElement;
      const rfqDest = document.getElementById("rfq-destination") as HTMLInputElement;
      expect(rfqOrigin.value).toBe("Guwahati");
      expect(rfqDest.value).toBe("Mumbai");
    });

    const quoteButtons = screen.getAllByRole("button", { name: /Quote Service/i });
    fireEvent.click(quoteButtons[5]!);

    await waitFor(() => {
      const serviceSelect = document.getElementById("rfq-service") as HTMLSelectElement;
      expect(serviceSelect.value).toBe(SERVICES[5]!.id);
    });

    const uniquePosters = new Set(SERVICES.map((s) => s.posterImage));
    const uniqueVideos = new Set(SERVICES.map((s) => s.hoverVideo));
    expect(uniquePosters.size).toBe(6);
    expect(uniqueVideos.size).toBe(6);

    const heroSection = document.getElementById("top")!;
    const heroPoster = heroSection.querySelector('img[src="/images/hero-poster.webp"]');
    const heroVideo = heroSection.querySelector("video");
    expect(heroPoster).not.toBeNull();
    expect(heroPoster?.getAttribute("fetchpriority")).toBe("high");
    expect(heroVideo?.querySelector("source")?.getAttribute("src")).toBe(
      "/videos/hero-freight.mp4",
    );
    expect(
      heroVideo?.querySelector('source[src="/videos/hero-freight-mobile.mp4"]'),
    ).not.toBeNull();

    const servicesSection = document.getElementById("services")!;
    expect(servicesSection.className).toContain("scroll-mt-24");
    expect(screen.queryByText(/^Live$/i)).not.toBeInTheDocument();
    const hoverVideos = servicesSection.querySelectorAll("video");
    expect(hoverVideos.length).toBe(6);
    hoverVideos.forEach((v) => {
      expect(["auto", "none"]).toContain(v.getAttribute("preload"));
      expect(v.className).toContain("hidden");
      expect(v.className).toContain("md:block");
      expect(v.className).toContain("pointer-events-none");
      expect(v.className).toContain("opacity-0");
    });
  }, 15000);

  it("toggles WahanEdge Vision/Mission, displays 3-column pillars, and switches ExecutionProtocol stages", async () => {
    render(<TestPageHarness />);

    fireEvent.click(screen.getByRole("tab", { name: "Our Mission" }));
    expect(await screen.findByText(/Deliver measurable on-time reliability/i)).toBeInTheDocument();

    expect(screen.getByText("Procurement Logistics")).toBeInTheDocument();
    expect(screen.getByText("Order & WMS Control")).toBeInTheDocument();
    expect(screen.getByText("Reverse Logistics")).toBeInTheDocument();
    expect(screen.getByText(/Structured return pickups from distributors/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /03.*Live Corridor GPS/i }));
    expect(await screen.findByText(/Kolkata → Delhi NCR/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /04.*Verified e-PoD/i }));
    expect(await screen.findByText(/Consignee e-PoD Verified/i)).toBeInTheDocument();
  }, 15000);

  it("updates Choropleth Map hub telemetry, Ship From pre-fill, and Industries Plan Lane", async () => {
    render(<TestPageHarness />);

    fireEvent.click(screen.getByRole("button", { name: /Inspect Mumbai hub/i }));
    expect(await screen.findByText(/Hub Telemetry · Mumbai/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Ship From Mumbai/i }));
    await waitFor(() => {
      const rfqOrigin = document.getElementById("rfq-origin") as HTMLInputElement;
      expect(rfqOrigin.value).toBe("Mumbai");
    });

    fireEvent.click(screen.getByRole("tab", { name: /Cement & Steel/i }));
    expect(
      await screen.findByText(/Railway siding CFA clearance and compliant industrial stockyards/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Plan Lane/i }));
    await waitFor(() => {
      const serviceSelect = document.getElementById("rfq-service") as HTMLSelectElement;
      expect(serviceSelect.value).toBe(SERVICES[2]!.id);
    });
  }, 15000);

  it("validates QuoteContactHub and renders RFQ dispatch receipt", async () => {
    render(<TestPageHarness />);

    fireEvent.click(screen.getByRole("button", { name: /Submit Freight RFQ/i }));
    expect(screen.getByText(/Full name is required\./i)).toBeInTheDocument();

    fireEvent.change(document.getElementById("rfq-full-name")!, {
      target: { value: "Anirban Sen" },
    });
    fireEvent.change(document.getElementById("rfq-company")!, {
      target: { value: "Bengal Engineering Works" },
    });
    fireEvent.change(document.getElementById("rfq-email")!, {
      target: { value: "ops@bengaleng.in" },
    });
    fireEvent.change(document.getElementById("rfq-phone")!, {
      target: { value: "+91 98300 12345" },
    });
    fireEvent.change(document.getElementById("rfq-origin")!, {
      target: { value: "Kolkata" },
    });
    fireEvent.change(document.getElementById("rfq-destination")!, {
      target: { value: "Chennai" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Submit Freight RFQ/i }));

    expect(
      await screen.findByText(/Dispatch Receipt Confirmed/i, {}, { timeout: 3000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/WHN-RFQ-2026-/i)).toBeInTheDocument();
  }, 15000);
});
