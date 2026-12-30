import { useState } from "react";
import { FileDown, MessageSquare, Phone, Radio } from "lucide-react";
import { BRAND_INFO, CONTACT_LEDGER, SERVICES } from "@/data/siteConfig";
import { ArrowButton } from "@/components/motion/MotionPrimitives";

interface ControlTowerStripProps {
  onRequestQuote?: () => void;
}

/**
 * Shared 24/7 Control Tower & Instant Escalation Strip.
 * Used as the conversion bridge on Home and the escalation header on /contact.
 */
export function ControlTowerStrip({ onRequestQuote }: ControlTowerStripProps) {
  const [brochureDownloaded, setBrochureDownloaded] = useState(false);

  const handleDownloadBrochure = () => {
    const profileText = [
      `${BRAND_INFO.name} — Corporate Capability Summary`,
      `====================================================`,
      `HQ: ${CONTACT_LEDGER.hqAddress}`,
      `Dispatch Desk: ${CONTACT_LEDGER.salesPhoneDisplay}`,
      `RFQ Email: ${CONTACT_LEDGER.dispatchEmail}`,
      ``,
      `Core Services:`,
      ...SERVICES.map((s) => `- ${s.index} ${s.title}: ${s.summary}`),
    ].join("\n");

    const blob = new Blob([profileText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Wahan-India-Logistics-Company-Profile.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setBrochureDownloaded(true);
    window.setTimeout(() => setBrochureDownloaded(false), 2500);
  };

  return (
    <div className="border-y border-white/10 bg-[#0B1220] py-7 text-white sm:py-9">
      <div className="container-editorial flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#131C2E] text-[#16A34A]">
            <Radio className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#16A34A]" />
              <p className="font-display text-base font-bold text-white sm:text-lg">
                24/7 Control Tower &amp; Direct Escalation Desk
              </p>
            </div>
            <p className="mt-0.5 text-sm text-slate-300">
              Urgent lane indent, active transit escalation, or enterprise tender pack.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={CONTACT_LEDGER.salesPhoneHref}
            className="tabular-nums inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/45 hover:bg-white/15"
          >
            <Phone className="h-4 w-4 text-[#F15A3F]" strokeWidth={1.75} />
            <span>{CONTACT_LEDGER.salesPhoneDisplay}</span>
          </a>

          <a
            href={CONTACT_LEDGER.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/45 hover:bg-white/10"
          >
            <MessageSquare className="h-4 w-4 text-[#F15A3F]" strokeWidth={1.75} />
            <span>WhatsApp Dispatch</span>
          </a>

          <button
            type="button"
            onClick={handleDownloadBrochure}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/45 hover:text-white"
          >
            <FileDown className="h-4 w-4" strokeWidth={1.75} />
            <span>{brochureDownloaded ? "Profile Downloaded" : "Download Company Profile"}</span>
          </button>

          {onRequestQuote && (
            <ArrowButton variant="signal" size="md" onClick={onRequestQuote}>
              Get Rate &amp; Quote
            </ArrowButton>
          )}
        </div>
      </div>
    </div>
  );
}
