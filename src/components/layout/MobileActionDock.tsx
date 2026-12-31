import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Phone, Search } from "lucide-react";
import { CONTACT_LEDGER } from "@/data/siteConfig";
import { EASE_EDITORIAL } from "@/components/motion/MotionPrimitives";

interface MobileActionDockProps {
  onOpenTracker: () => void;
  onRequestQuote: () => void;
}

/**
 * Mobile-only bottom utility bar keeping Track, Quote, and Call Desk pinned
 * without overlapping lower content when paired with `pb-20 md:pb-0` on `<main>`.
 */
export function MobileActionDock({ onOpenTracker, onRequestQuote }: MobileActionDockProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById("top");
      const threshold = heroEl ? Math.max(heroEl.offsetHeight * 0.65, 360) : 360;
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mobile-action-dock"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          className="fixed inset-x-3 bottom-3 z-40 md:hidden"
        >
          <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/15 bg-[#0B1220]/95 p-1.5 text-white shadow-xl backdrop-blur-xl">
            <button
              type="button"
              onClick={onOpenTracker}
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold text-white/90 transition-colors active:bg-white/10"
            >
              <Search className="h-3.5 w-3.5 text-[#F15A3F]" strokeWidth={2} />
              <span>Track</span>
            </button>

            <button
              type="button"
              onClick={onRequestQuote}
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#D9381E] py-2.5 text-xs font-semibold text-white transition-colors active:bg-[#B92D16]"
            >
              <FileText className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Quote</span>
            </button>

            <a
              href={CONTACT_LEDGER.salesPhoneHref}
              className="flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold text-white/90 transition-colors active:bg-white/10"
            >
              <Phone className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} />
              <span>Call Desk</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
