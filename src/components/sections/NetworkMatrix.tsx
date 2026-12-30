import { useCallback, useEffect, useRef, useState } from "react";
import indiaMap from "@svg-maps/india";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import {
  ACTIVE_OPERATING_STATES,
  NETWORK_CORRIDORS,
  NETWORK_HUBS,
  type HubRegionGroup,
  type NetworkHub,
} from "@/data/siteConfig";
import {
  ArrowButton,
  EASE_EDITORIAL,
  MaskedHeading,
  RevealBlock,
  VIEWPORT_ONCE,
} from "@/components/motion/MotionPrimitives";

interface SvgMapLocation {
  id: string;
  name: string;
  path: string;
}

const INDIA_LOCATIONS = (indiaMap as { locations: SvgMapLocation[] }).locations;

interface NetworkMatrixProps {
  onShipFromCity: (city: string) => void;
}

const REGION_TABS: { id: HubRegionGroup; label: string; anchorHubId: string }[] = [
  { id: "eastern", label: "East Core", anchorHubId: "kolkata" },
  { id: "north-west", label: "North & West", anchorHubId: "delhi" },
  { id: "south-deccan", label: "South", anchorHubId: "hyderabad" },
];

// Calibrated SVG positions in @svg-maps/india coordinate frame (0 0 612 696)
const HUB_SVG_POSITIONS: Record<string, readonly [number, number]> = {
  kolkata: [438, 350],
  ranchi: [342, 310],
  patna: [377, 274],
  siliguri: [434, 254],
  guwahati: [500, 270],
  delhi: [186, 210],
  ahmedabad: [84, 344],
  mumbai: [108, 444],
  hyderabad: [237, 457],
  bengaluru: [194, 558],
  chennai: [248, 566],
};

export function NetworkMatrix({ onShipFromCity }: NetworkMatrixProps) {
  const [selectedHubId, setSelectedHubId] = useState<string>("kolkata");
  const [activeRegion, setActiveRegion] = useState<HubRegionGroup>("eastern");
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const manualPauseTimerRef = useRef<number | null>(null);
  const inView = useInView(sectionRef, { amount: "some" });
  const shouldReduce = useReducedMotion();

  const activeHub: NetworkHub =
    NETWORK_HUBS.find((h) => h.id === selectedHubId) ?? NETWORK_HUBS[0]!;

  const regionHubs = NETWORK_HUBS.filter((h) => h.regionGroup === activeRegion);

  const regionStateCodes = new Set(regionHubs.flatMap((hub) => hub.stateCodes));
  const activeHubStates = new Set(activeHub.stateCodes);
  const operatingStates = new Set(ACTIVE_OPERATING_STATES);

  const triggerManualInactivityCooldown = useCallback(() => {
    setIsManualPaused(true);
    if (manualPauseTimerRef.current !== null) {
      window.clearTimeout(manualPauseTimerRef.current);
    }
    manualPauseTimerRef.current = window.setTimeout(() => {
      setIsManualPaused(false);
      setCycleKey((k) => k + 1);
    }, 8000);
  }, []);

  useEffect(() => {
    return () => {
      if (manualPauseTimerRef.current !== null) {
        window.clearTimeout(manualPauseTimerRef.current);
      }
    };
  }, []);

  const handleRegionSelect = (regionId: HubRegionGroup) => {
    const tabMeta = REGION_TABS.find((t) => t.id === regionId);
    setActiveRegion(regionId);
    if (tabMeta) {
      setSelectedHubId(tabMeta.anchorHubId);
    }
    setCycleKey((k) => k + 1);
    triggerManualInactivityCooldown();
  };

  const handleHubSelect = (hub: NetworkHub) => {
    setSelectedHubId(hub.id);
    setActiveRegion(hub.regionGroup);
    setCycleKey((k) => k + 1);
  };

  const isLoopActive = inView && !isManualPaused && !shouldReduce;

  // Clean 3000ms auto-cycling loop across East Core -> North & West -> South
  useEffect(() => {
    if (!isLoopActive) return;

    const timer = window.setInterval(() => {
      setActiveRegion((prevRegion) => {
        const currentIdx = REGION_TABS.findIndex((t) => t.id === prevRegion);
        const nextTab = REGION_TABS[(currentIdx + 1) % REGION_TABS.length]!;
        setSelectedHubId(nextTab.anchorHubId);
        return nextTab.id;
      });
      setCycleKey((k) => k + 1);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isLoopActive]);

  return (
    <section
      id="network"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#F5F6F8] py-14 text-[#0F172A] lg:py-20"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12 lg:pb-10">
          <div className="lg:col-span-7">
            <RevealBlock yOffset={10}>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#D9381E] uppercase">
                Pan-India Presence
              </p>
            </RevealBlock>
            <MaskedHeading
              as="h2"
              lines={["Strategic Hubs Across", "India's Industrial Corridors."]}
              className="font-display mt-2.5 text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06] font-bold tracking-[-0.025em] text-[#0B1220]"
            />
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <RevealBlock delay={0.08} yOffset={10}>
              <p className="max-w-[46ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                Headquartered in Eastern India with connected hubs serving North, West, South, and
                Northeast distribution networks.
              </p>
            </RevealBlock>
          </div>
        </div>

        {/* Balanced 12-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left 7 Cols: Zoomed Choropleth India Map Card */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6 lg:col-span-7 lg:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D9381E]" strokeWidth={1.75} />
                <span className="text-sm font-semibold text-[#0B1220]">
                  Active State &amp; Corridor Footprint
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#DCE3EE]" />
                  Active States
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#F5CFC8] ring-1 ring-[#D9381E]/60" />
                  Selected Hub
                </span>
              </div>
            </div>

            {/* Tightly Cropped India Projection */}
            <div className="relative flex flex-1 items-center justify-center py-2 sm:py-3">
              <svg
                viewBox="-14 4 636 680"
                className="mx-auto h-[260px] w-full sm:h-[340px] lg:h-auto lg:max-h-[540px]"
                role="img"
                aria-label="State-level choropleth map of India showing Wahan India Logistics operating states and anchor hubs"
              >
                {/* State Polygons */}
                <g>
                  {INDIA_LOCATIONS.map((loc: SvgMapLocation) => {
                    const isHubState = activeHubStates.has(loc.id);
                    const isRegionState = regionStateCodes.has(loc.id);
                    const isActiveOperating = operatingStates.has(loc.id);

                    const fill = isHubState
                      ? "#F5CFC8"
                      : isRegionState
                        ? "#C6D3E6"
                        : isActiveOperating
                          ? "#DCE3EE"
                          : "#F3F5F8";

                    return (
                      <path
                        key={loc.id}
                        d={loc.path}
                        fill={fill}
                        stroke="#FFFFFF"
                        strokeWidth={1.25}
                        className="transition-colors duration-250 ease-out"
                      >
                        <title>{loc.name}</title>
                      </path>
                    );
                  })}
                </g>

                {/* Animated Trunk Corridor Curves + Travelling Pulse Dot */}
                {NETWORK_CORRIDORS.map((corridor, idx) => {
                  const pFrom = HUB_SVG_POSITIONS[corridor.from];
                  const pTo = HUB_SVG_POSITIONS[corridor.to];
                  if (!pFrom || !pTo) return null;

                  const isHighlighted =
                    corridor.from === activeHub.id ||
                    corridor.to === activeHub.id ||
                    (!activeHub.isMapAnchor &&
                      (corridor.from === "kolkata" || corridor.to === "kolkata"));

                  const midX = (pFrom[0] + pTo[0]) / 2;
                  const midY = (pFrom[1] + pTo[1]) / 2 - 22;
                  const d = `M ${pFrom[0]} ${pFrom[1]} Q ${midX} ${midY} ${pTo[0]} ${pTo[1]}`;

                  return (
                    <g key={corridor.id}>
                      <motion.path
                        d={d}
                        fill="none"
                        stroke={isHighlighted ? "#D9381E" : "#0B1220"}
                        strokeOpacity={isHighlighted ? 0.9 : 0.2}
                        strokeWidth={isHighlighted ? 2.4 : 1.15}
                        strokeDasharray={isHighlighted ? "none" : "4 4"}
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{
                          duration: 0.85,
                          delay: 0.08 + idx * 0.05,
                          ease: EASE_EDITORIAL,
                        }}
                      />

                      {isHighlighted && (
                        <circle r="3.4" fill="#D9381E">
                          <animateMotion
                            dur={`${2.5 + (idx % 3) * 0.4}s`}
                            repeatCount="indefinite"
                            path={d}
                          />
                        </circle>
                      )}
                    </g>
                  );
                })}

                {/* 7 Non-Overlapping Anchor Hubs with Concentric Radar Pulse & White Halos */}
                {NETWORK_HUBS.filter((h) => h.isMapAnchor).map((hub) => {
                  const pos = HUB_SVG_POSITIONS[hub.id];
                  if (!pos) return null;

                  const isActive = hub.id === activeHub.id;
                  const offset = hub.labelOffset ?? {
                    dx: 12,
                    dy: 4,
                    anchor: "start" as const,
                  };

                  return (
                    <g
                      key={hub.id}
                      transform={`translate(${pos[0]}, ${pos[1]})`}
                      className="cursor-pointer"
                      onClick={() => handleHubSelect(hub)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${hub.city} hub`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleHubSelect(hub);
                        }
                      }}
                    >
                      {isActive && (
                        <motion.circle
                          r="14"
                          fill="#D9381E"
                          fillOpacity={0.18}
                          stroke="#D9381E"
                          strokeWidth="1.25"
                          animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.9, 0.35, 0.9] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                      <circle r="16" fill="transparent" />
                      <circle
                        r={isActive ? 6 : hub.isPrimaryHQ ? 5.2 : 4.4}
                        fill={isActive ? "#D9381E" : "#0B1220"}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={offset.dx}
                        y={offset.dy}
                        textAnchor={offset.anchor}
                        fill={isActive ? "#D9381E" : "#0B1220"}
                        stroke="#FFFFFF"
                        strokeWidth={4}
                        strokeLinejoin="round"
                        style={{ paintOrder: "stroke" }}
                        fontSize="13.5"
                        fontFamily="Inter, sans-serif"
                        fontWeight={isActive ? "700" : "600"}
                        className={
                          !isActive &&
                          (hub.id === "ahmedabad" ||
                            hub.id === "guwahati" ||
                            hub.id === "bengaluru")
                            ? "max-[399px]:hidden"
                            : undefined
                        }
                      >
                        {hub.isPrimaryHQ ? `${hub.city} HQ` : hub.city}
                      </text>
                    </g>
                  );
                })}

                {/* Feeder Hub Pin */}
                {!activeHub.isMapAnchor &&
                  (() => {
                    const pos = HUB_SVG_POSITIONS[activeHub.id];
                    if (!pos) return null;
                    return (
                      <g transform={`translate(${pos[0]}, ${pos[1]})`}>
                        <motion.circle
                          r="13"
                          fill="#D9381E"
                          fillOpacity={0.2}
                          stroke="#D9381E"
                          strokeWidth="1.2"
                          animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.9, 0.4, 0.9] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                        <circle r="5" fill="#D9381E" stroke="#FFFFFF" strokeWidth="2" />
                        <text
                          x={10}
                          y={-8}
                          fill="#D9381E"
                          stroke="#FFFFFF"
                          strokeWidth={4}
                          strokeLinejoin="round"
                          style={{ paintOrder: "stroke" }}
                          fontSize="13"
                          fontFamily="Inter, sans-serif"
                          fontWeight="700"
                        >
                          {activeHub.city}
                        </text>
                      </g>
                    );
                  })()}
              </svg>
            </div>

            {/* Compact Docked Corridor Metrics Bar Inside Map Card */}
            <div className="grid grid-cols-3 gap-3 border-t border-slate-200 pt-4 text-center sm:text-left">
              <div>
                <span className="tabular-nums block text-sm font-bold text-[#0B1220]">
                  18+ Operating States
                </span>
                <span className="text-[11px] text-slate-500">Pan-India Permit Coverage</span>
              </div>
              <div className="border-x border-slate-200 px-3">
                <span className="tabular-nums block text-sm font-bold text-[#0B1220]">
                  11 Trunk Nodes
                </span>
                <span className="text-[11px] text-slate-500">Eastern Core to Metros</span>
              </div>
              <div className="pl-1">
                <span className="tabular-nums block text-sm font-bold text-[#0B1220]">
                  24/7 GPS Coverage
                </span>
                <span className="text-[11px] text-slate-500">Live Geofence Alerts</span>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: 3-Second Auto-Cycling Tabs + Hub Cards + Animated Telemetry Box */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6 lg:col-span-5 lg:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Filter by Region
                </p>
                <span className="text-[11px] font-medium text-slate-400">
                  {isLoopActive ? "Auto-cycling" : "Paused"}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Regional Coverage Tabs"
                className="mt-3 grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-[#F5F6F8] p-1"
              >
                {REGION_TABS.map((tab) => {
                  const isSelected = tab.id === activeRegion;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleRegionSelect(tab.id)}
                      className={`relative cursor-pointer overflow-hidden rounded-md px-2 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                        isSelected ? "text-white" : "text-slate-600 hover:text-[#0B1220]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="networkRegionTab"
                          transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                          className="absolute inset-0 rounded-md bg-[#0B1220]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>

                      {/* 3-Second Progress Indicator Along Bottom Edge of Active Button */}
                      {isSelected && isLoopActive && (
                        <motion.span
                          key={`${activeRegion}-${cycleKey}`}
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 3, ease: "linear" }}
                          className="absolute inset-x-0 bottom-0 z-20 h-[2px] origin-left bg-[#D9381E]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-2">
                {regionHubs.map((hub, idx) => {
                  const isSelected = hub.id === activeHub.id;
                  return (
                    <motion.button
                      key={hub.id}
                      type="button"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: idx * 0.035,
                        ease: EASE_EDITORIAL,
                      }}
                      onClick={() => handleHubSelect(hub)}
                      className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-[#D9381E] bg-[#D9381E]/[0.04]"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-[#0B1220] sm:text-base">
                          {hub.city}
                          {hub.isPrimaryHQ ? " (HQ)" : ""}
                        </h3>
                        <span
                          className={`text-xs font-semibold ${
                            isSelected ? "text-[#D9381E]" : "text-slate-500"
                          }`}
                        >
                          {hub.role}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {hub.capabilities}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Animated Non-Duplicated Active Hub Telemetry Box */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-[#0B1220] p-5 text-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHub.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <span className="text-xs font-semibold tracking-wider text-[#F15A3F] uppercase">
                      Hub Telemetry · {activeHub.city}
                    </span>
                    <span className="text-xs text-slate-300">{activeHub.stateName}</span>
                  </div>

                  <div className="mt-3.5 space-y-3">
                    <div>
                      <span className="block text-[11px] text-slate-400">
                        Connected Trunk Corridors
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {activeHub.trunkLanes.map((lane) => (
                          <span
                            key={lane}
                            className="tabular-nums rounded border border-white/15 bg-white/10 px-2 py-0.5 text-xs font-semibold text-white"
                          >
                            {lane}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div>
                        <span className="block text-[11px] text-slate-400">Available Modes</span>
                        <p className="mt-0.5 text-xs font-semibold text-white">
                          {activeHub.availableModes.join(" · ")}
                        </p>
                      </div>
                      <div>
                        <span className="block text-[11px] text-slate-400">Dispatch SLA</span>
                        <p className="tabular-nums mt-0.5 text-xs font-semibold text-[#4ADE80]">
                          {activeHub.dispatchSla}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-3.5">
                    <ArrowButton
                      variant="signal"
                      size="sm"
                      className="w-full"
                      onClick={() => onShipFromCity(activeHub.city)}
                    >
                      Ship From {activeHub.city}
                    </ArrowButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
