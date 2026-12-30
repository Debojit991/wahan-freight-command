import { MARQUEE_CAPABILITIES, TELEMETRY_METRICS } from "@/data/siteConfig";
import { CountUpMetric, RevealBlock } from "@/components/motion/MotionPrimitives";

export function TelemetryStrip() {
  const repeatedCapabilities = [
    ...MARQUEE_CAPABILITIES,
    ...MARQUEE_CAPABILITIES,
    ...MARQUEE_CAPABILITIES,
  ];

  return (
    <section
      aria-label="Scale and Operational Standards"
      className="border-b border-slate-200 bg-white text-[#0F172A]"
    >
      {/* Compact 4-Column KPI Strip */}
      <div className="container-editorial">
        <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {TELEMETRY_METRICS.map((metric, idx) => (
            <RevealBlock
              key={metric.id}
              delay={idx * 0.04}
              yOffset={8}
              className={`py-7 sm:px-6 lg:py-9 ${
                idx > 0 ? "lg:border-l lg:border-slate-200" : "lg:pl-0"
              } ${idx % 2 === 1 ? "sm:border-l sm:border-slate-200" : ""} ${
                idx >= 2 ? "sm:border-t sm:border-slate-200 lg:border-t-0" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="font-display tabular-nums text-4xl font-bold tracking-tight text-[#0B1220] sm:text-[2.75rem]">
                  {metric.staticDisplay ? (
                    <span>{metric.staticDisplay}</span>
                  ) : (
                    <CountUpMetric
                      value={metric.value ?? 0}
                      {...(metric.decimals !== undefined ? { decimals: metric.decimals } : {})}
                      suffix={metric.suffix ?? ""}
                    />
                  )}
                </div>
                {metric.isLive && (
                  <span
                    aria-label="Live 24/7 status"
                    className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-[#16A34A] ring-4 ring-[#16A34A]/20"
                  />
                )}
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">{metric.label}</p>
              <p className="mt-0.5 text-xs text-slate-500">{metric.sublabel}</p>
            </RevealBlock>
          ))}
        </div>
      </div>

      {/* Kinetic Operational Standards Marquee with Soft Edge Masks */}
      <div className="marquee-wrapper relative overflow-hidden border-t border-slate-200 bg-[#F5F6F8] py-3.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F5F6F8] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F5F6F8] to-transparent"
        />
        <div className="animate-marquee flex items-center gap-8">
          {repeatedCapabilities.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex shrink-0 items-center gap-8 text-xs font-medium tracking-widest text-slate-500 uppercase"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#D9381E]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
