import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Clock,
  Copy,
  FileDown,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Radio,
} from "lucide-react";
import { BRAND_INFO, CONTACT_LEDGER, SERVICES, type QuotePrefillPayload } from "@/data/siteConfig";
import {
  ArrowButton,
  EASE_EDITORIAL,
  MaskedHeading,
  RevealBlock,
} from "@/components/motion/MotionPrimitives";

interface QuoteContactHubProps {
  prefill: QuotePrefillPayload;
}

interface QuoteFormState {
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  serviceId: string;
  originCity: string;
  destinationCity: string;
  notes: string;
}

interface QuoteFormErrors {
  fullName?: string;
  companyName?: string;
  workEmail?: string;
  phoneNumber?: string;
  serviceId?: string;
  originCity?: string;
  destinationCity?: string;
}

interface SubmittedReceipt {
  ticketId: string;
  timestamp: string;
  data: QuoteFormState;
  serviceTitle: string;
}

const INITIAL_FORM: QuoteFormState = {
  fullName: "",
  companyName: "",
  workEmail: "",
  phoneNumber: "",
  serviceId: SERVICES[0]!.id,
  originCity: "",
  destinationCity: "",
  notes: "",
};

export function QuoteContactHub({ prefill }: QuoteContactHubProps) {
  const [form, setForm] = useState<QuoteFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [highlightPulse, setHighlightPulse] = useState(false);
  const [brochureDownloaded, setBrochureDownloaded] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (prefill.triggerCount === 0) return;

    setReceipt(null);
    setForm((prev) => ({
      ...prev,
      serviceId: prefill.serviceId ?? prev.serviceId,
      originCity: prefill.origin ?? prev.originCity,
      destinationCity: prefill.destination ?? prev.destinationCity,
      notes:
        prefill.weightOrLoad && prefill.notes
          ? `${prefill.weightOrLoad} — ${prefill.notes}`
          : prefill.weightOrLoad
            ? `Estimated load: ${prefill.weightOrLoad}`
            : (prefill.notes ?? prev.notes),
    }));

    setHighlightPulse(true);
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
    const pulseTimer = window.setTimeout(() => {
      setHighlightPulse(false);
    }, 1800);

    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(pulseTimer);
    };
  }, [prefill]);

  const validate = (state: QuoteFormState): QuoteFormErrors => {
    const next: QuoteFormErrors = {};
    if (!state.fullName.trim()) next.fullName = "Full name is required.";
    if (!state.companyName.trim()) next.companyName = "Company name is required.";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!state.workEmail.trim()) {
      next.workEmail = "Work email is required.";
    } else if (!emailRegex.test(state.workEmail.trim())) {
      next.workEmail = "Enter a valid work email address.";
    }

    const digitsOnly = state.phoneNumber.replace(/\D/g, "");
    if (!state.phoneNumber.trim()) {
      next.phoneNumber = "Phone number is required.";
    } else if (digitsOnly.length < 10) {
      next.phoneNumber = "Enter a valid 10-digit phone number.";
    }

    if (!state.serviceId) next.serviceId = "Select a logistics service.";
    if (!state.originCity.trim()) next.originCity = "Origin city is required.";
    if (!state.destinationCity.trim()) next.destinationCity = "Destination city is required.";

    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const randomDigits = Math.floor(1000 + Math.random() * 9000);
      const selectedService =
        SERVICES.find((s) => s.id === form.serviceId)?.title ?? "Integrated Logistics";
      const nowFormatted = new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date());

      setReceipt({
        ticketId: `WHN-RFQ-2026-${randomDigits}`,
        timestamp: nowFormatted,
        data: { ...form },
        serviceTitle: selectedService,
      });
      setIsSubmitting(false);
    }, 350);
  };

  const handleCopyTicket = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.ticketId);
      setCopiedTicket(true);
      window.setTimeout(() => setCopiedTicket(false), 1800);
    } catch {
      setCopiedTicket(false);
    }
  };

  const handleReset = () => {
    setReceipt(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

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

  const updateField = <K extends keyof QuoteFormState>(key: K, value: QuoteFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key as keyof QuoteFormErrors];
        return copy;
      });
    }
  };

  return (
    <section id="quote-hub" className="scroll-mt-24 bg-[#F5F6F8] text-[#0F172A] sm:scroll-mt-28">
      {/* 24/7 Control Tower & Instant Escalation Strip */}
      <div className="border-y border-white/10 bg-[#0B1220] py-6 text-white sm:py-8">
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
              className="inline-flex items-center gap-2 rounded-lg bg-[#D9381E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B92D16]"
            >
              <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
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
          </div>
        </div>
      </div>

      {/* Unified Request a Freight or 3PL Quote Hub */}
      <div className="py-14 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left 5 Cols: Calm Direct Ledger */}
            <div className="lg:col-span-5">
              <RevealBlock yOffset={10}>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#D9381E] uppercase">
                  Contact &amp; Inquiries
                </p>
              </RevealBlock>
              <MaskedHeading
                as="h2"
                lines={["Request a Freight", "or 3PL Quote."]}
                className="font-display mt-2.5 text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.025em] text-[#0B1220]"
              />
              <RevealBlock delay={0.08} yOffset={10}>
                <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                  {CONTACT_LEDGER.slaResponseTime} Share your origin, destination, and fleet or
                  warehouse requirements.
                </p>
              </RevealBlock>

              <div className="mt-8 space-y-5 border-t border-slate-200 pt-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#D9381E]">
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-slate-500">
                      Direct Dispatch Desk
                    </span>
                    <a
                      href={CONTACT_LEDGER.salesPhoneHref}
                      className="tabular-nums mt-0.5 inline-block text-lg font-bold text-[#0B1220] transition-colors hover:text-[#D9381E]"
                    >
                      {CONTACT_LEDGER.salesPhoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#D9381E]">
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-slate-500">
                      Enterprise RFQ Email
                    </span>
                    <a
                      href={`mailto:${CONTACT_LEDGER.dispatchEmail}`}
                      className="mt-0.5 inline-block text-base font-semibold break-all text-[#0B1220] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#D9381E] hover:decoration-[#D9381E]"
                    >
                      {CONTACT_LEDGER.dispatchEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#D9381E]">
                    <MapPin className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-slate-500">
                      {CONTACT_LEDGER.hqLabel}
                    </span>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-700">
                      {CONTACT_LEDGER.hqAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#16A34A]">
                    <Clock className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-flex items-center rounded-md bg-[#16A34A]/10 px-2.5 py-0.5 text-xs font-semibold text-[#15803D]">
                      24/7 Control Room Active
                    </span>
                    <p className="mt-1 text-xs text-slate-500">{CONTACT_LEDGER.controlRoomHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Uncluttered White B2B Quote Form */}
            <div className="lg:col-span-7">
              <div
                className={`rounded-xl border bg-white p-5 transition-all duration-300 sm:p-8 lg:p-9 ${
                  highlightPulse ? "border-[#D9381E] ring-4 ring-[#D9381E]/15" : "border-slate-200"
                }`}
              >
                <AnimatePresence mode="wait">
                  {receipt ? (
                    <motion.div
                      key="rfq-receipt"
                      initial={{ opacity: 0, scale: 0.98, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
                        <div>
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#16A34A]/10 px-2.5 py-1 text-xs font-semibold text-[#15803D]">
                            <Check className="h-3.5 w-3.5" strokeWidth={2} />
                            Inquiry Confirmed
                          </span>
                          <h3 className="font-display mt-3 text-2xl font-bold text-[#0B1220]">
                            Dispatch Receipt Confirmed
                          </h3>
                        </div>

                        <div className="rounded-lg border border-slate-200 bg-[#F5F6F8] px-4 py-2.5">
                          <span className="block text-[11px] font-medium text-slate-500">
                            Reference Ticket
                          </span>
                          <div className="mt-1 flex items-center gap-2">
                            <span className="tabular-nums text-sm font-bold text-[#0B1220]">
                              {receipt.ticketId}
                            </span>
                            <button
                              type="button"
                              onClick={handleCopyTicket}
                              aria-label="Copy RFQ ticket reference"
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#D9381E] hover:text-[#D9381E]"
                            >
                              {copiedTicket ? (
                                <Check className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} />
                              ) : (
                                <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 rounded-xl border border-slate-200 bg-[#F5F6F8] p-6 sm:grid-cols-2">
                        <div>
                          <span className="text-xs text-slate-500">Submitted At</span>
                          <p className="tabular-nums mt-1 text-xs font-semibold text-[#0B1220]">
                            {receipt.timestamp}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500">Service Mode</span>
                          <p className="mt-1 text-sm font-semibold text-[#0B1220]">
                            {receipt.serviceTitle}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500">Contact &amp; Company</span>
                          <p className="mt-1 text-sm text-[#0B1220]">
                            {receipt.data.fullName} · {receipt.data.companyName}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500">Corridor Lane</span>
                          <p className="mt-1 text-sm font-semibold text-[#0B1220]">
                            {receipt.data.originCity} → {receipt.data.destinationCity}
                          </p>
                        </div>
                        {receipt.data.notes && (
                          <div className="sm:col-span-2">
                            <span className="text-xs text-slate-500">Load &amp; Notes</span>
                            <p className="mt-1 text-sm text-slate-600">{receipt.data.notes}</p>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <p className="text-xs text-slate-500">
                          Quote response will be sent to{" "}
                          <span className="font-semibold text-[#0B1220]">
                            {receipt.data.workEmail}
                          </span>
                        </p>
                        <ArrowButton variant="navy" size="md" onClick={handleReset}>
                          Submit Another Inquiry
                        </ArrowButton>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="rfq-form"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                        <h3 className="font-display text-xl font-bold text-[#0B1220]">
                          Structured Lane &amp; 3PL Inquiry
                        </h3>
                        <span className="text-xs text-slate-500">* Required fields</span>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="rfq-full-name"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Full Name *
                          </label>
                          <input
                            ref={nameInputRef}
                            id="rfq-full-name"
                            type="text"
                            value={form.fullName}
                            onChange={(e) => updateField("fullName", e.target.value)}
                            placeholder="Rajesh Chatterjee"
                            className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none ${
                              errors.fullName
                                ? "border-[#D9381E]"
                                : "border-slate-300 focus:border-[#D9381E]"
                            }`}
                          />
                          {errors.fullName && (
                            <p className="mt-1 text-xs text-[#D9381E]">{errors.fullName}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="rfq-company"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Company Name *
                          </label>
                          <input
                            id="rfq-company"
                            type="text"
                            value={form.companyName}
                            onChange={(e) => updateField("companyName", e.target.value)}
                            placeholder="Eastern Industrial Mfg. Pvt. Ltd."
                            className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none ${
                              errors.companyName
                                ? "border-[#D9381E]"
                                : "border-slate-300 focus:border-[#D9381E]"
                            }`}
                          />
                          {errors.companyName && (
                            <p className="mt-1 text-xs text-[#D9381E]">{errors.companyName}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="rfq-email"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Work Email *
                          </label>
                          <input
                            id="rfq-email"
                            type="email"
                            value={form.workEmail}
                            onChange={(e) => updateField("workEmail", e.target.value)}
                            placeholder="logistics@company.in"
                            className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none ${
                              errors.workEmail
                                ? "border-[#D9381E]"
                                : "border-slate-300 focus:border-[#D9381E]"
                            }`}
                          />
                          {errors.workEmail && (
                            <p className="mt-1 text-xs text-[#D9381E]">{errors.workEmail}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="rfq-phone"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="rfq-phone"
                            type="tel"
                            value={form.phoneNumber}
                            onChange={(e) => updateField("phoneNumber", e.target.value)}
                            placeholder={CONTACT_LEDGER.sampleMobilePlaceholder}
                            className={`tabular-nums mt-1.5 h-11 w-full rounded-lg border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none ${
                              errors.phoneNumber
                                ? "border-[#D9381E]"
                                : "border-slate-300 focus:border-[#D9381E]"
                            }`}
                          />
                          {errors.phoneNumber && (
                            <p className="mt-1 text-xs text-[#D9381E]">{errors.phoneNumber}</p>
                          )}
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="rfq-service"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Service Mode *
                          </label>
                          <select
                            id="rfq-service"
                            value={form.serviceId}
                            onChange={(e) => updateField("serviceId", e.target.value)}
                            className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 transition-all focus:border-[#D9381E] focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none"
                          >
                            {SERVICES.map((svc) => (
                              <option key={svc.id} value={svc.id}>
                                {svc.index} — {svc.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="rfq-origin"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Origin City *
                          </label>
                          <input
                            id="rfq-origin"
                            type="text"
                            value={form.originCity}
                            onChange={(e) => updateField("originCity", e.target.value)}
                            placeholder="Kolkata"
                            className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none ${
                              errors.originCity
                                ? "border-[#D9381E]"
                                : "border-slate-300 focus:border-[#D9381E]"
                            }`}
                          />
                          {errors.originCity && (
                            <p className="mt-1 text-xs text-[#D9381E]">{errors.originCity}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="rfq-destination"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Destination City *
                          </label>
                          <input
                            id="rfq-destination"
                            type="text"
                            value={form.destinationCity}
                            onChange={(e) => updateField("destinationCity", e.target.value)}
                            placeholder="Delhi NCR"
                            className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none ${
                              errors.destinationCity
                                ? "border-[#D9381E]"
                                : "border-slate-300 focus:border-[#D9381E]"
                            }`}
                          />
                          {errors.destinationCity && (
                            <p className="mt-1 text-xs text-[#D9381E]">{errors.destinationCity}</p>
                          )}
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="rfq-notes"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Estimated Load &amp; Handling Notes
                          </label>
                          <textarea
                            id="rfq-notes"
                            rows={3}
                            value={form.notes}
                            onChange={(e) => updateField("notes", e.target.value)}
                            placeholder="Monthly lane frequency, warehouse square footage, FIFO/FEFO or temperature requirements..."
                            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#D9381E] focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                        <span className="text-xs text-slate-500">
                          No sensitive government ID numbers required.
                        </span>
                        <ArrowButton
                          type="submit"
                          variant="signal"
                          size="lg"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Submitting RFQ..." : "Submit Freight RFQ"}
                        </ArrowButton>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
