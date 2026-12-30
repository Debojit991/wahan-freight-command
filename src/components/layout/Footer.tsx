import {
  BRAND_INFO,
  CONTACT_LEDGER,
  FOOTER_LEGAL,
  INDUSTRY_VERTICALS,
  SERVICES,
} from "@/data/siteConfig";

interface FooterProps {
  onSelectService: (serviceId: string) => void;
  onSelectVertical: (verticalId: string) => void;
  onNavigateSection?: (sectionId: string) => void;
  onNavigateHome?: () => void;
  onRequestQuote?: () => void;
}

export function Footer({
  onSelectService,
  onSelectVertical,
  onNavigateSection,
  onNavigateHome,
  onRequestQuote,
}: FooterProps) {
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (onNavigateSection) {
      onNavigateSection(id);
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#0B1220] text-white">
      <div className="container-editorial py-14 lg:py-16">
        {/* Balanced 4-Column Enterprise Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Official Brand Logo & Summary */}
          <div className="min-w-0">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome();
                }
              }}
              className="inline-block"
            >
              <img
                src="/images/wahan-logo-dark.png"
                alt={BRAND_INFO.name}
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-slate-400">
              Pan-India 3PL, high-bay warehousing, railway CFA, and GPS-tracked corridor freight
              built for enterprise reliability.
            </p>
            <div className="mt-5 space-y-1.5 text-sm text-slate-300">
              <p className="tabular-nums">{CONTACT_LEDGER.salesPhoneDisplay}</p>
              <p className="break-all">{CONTACT_LEDGER.dispatchEmail}</p>
            </div>
          </div>

          {/* Column 2: Core Services */}
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(svc.id)}
                    className="cursor-pointer text-left text-sm text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Network & Industries */}
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Network &amp; Sectors
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#wahan-edge"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("wahan-edge");
                  }}
                  className="text-sm text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  The Wahan Edge
                </a>
              </li>
              <li>
                <a
                  href="#network"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("network");
                  }}
                  className="text-sm text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  Pan-India Hubs &amp; Map
                </a>
              </li>
              {INDUSTRY_VERTICALS.slice(0, 4).map((vert) => (
                <li key={vert.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectVertical(vert.id);
                      scrollToId("industries");
                    }}
                    className="cursor-pointer text-left text-sm text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {vert.shortLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Headquarters & Legal */}
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Headquarters &amp; Legal
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p className="leading-relaxed text-slate-400">{CONTACT_LEDGER.hqAddress}</p>
              <div className="tabular-nums border-t border-white/10 pt-3 text-xs text-slate-400">
                <p>GSTIN: {BRAND_INFO.gstNumber}</p>
                <p className="mt-1">CIN: {BRAND_INFO.cinPlaceholder}</p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onRequestQuote) {
                      onRequestQuote();
                    } else {
                      scrollToId("quote-hub");
                    }
                  }}
                  className="text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  Privacy Policy
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onRequestQuote) {
                      onRequestQuote();
                    } else {
                      scrollToId("quote-hub");
                    }
                  }}
                  className="text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-xs text-slate-400">
          <span>
            © {BRAND_INFO.copyrightYear} {BRAND_INFO.name}. All rights reserved.
          </span>
          <span>{FOOTER_LEGAL.complianceNote}</span>
        </div>
      </div>
    </footer>
  );
}
