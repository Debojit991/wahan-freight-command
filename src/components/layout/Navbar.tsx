import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BRAND_INFO, NAV_LINKS } from "@/data/siteConfig";
import { ArrowButton, EASE_EDITORIAL } from "@/components/motion/MotionPrimitives";

interface NavbarProps {
  onOpenTracker: (shipmentId?: string) => void;
  onRequestQuote: () => void;
  onNavigateSection?: (sectionId: string) => void;
  onNavigateHome?: () => void;
  onNavigateContact?: () => void;
  activePage?: "home" | "contact";
}

export function Navbar({
  onOpenTracker,
  onRequestQuote,
  onNavigateSection,
  onNavigateHome,
  onNavigateContact,
  activePage = "home",
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("top");
      const threshold = heroEl ? Math.max(heroEl.offsetHeight - 96, 120) : 120;
      setScrolled(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    document.body.style.overflow = "";
    setMobileOpen(false);
    const id = href.replace("#", "");
    if (activePage !== "home" && onNavigateSection) {
      onNavigateSection(id);
      return;
    }
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (onNavigateSection) {
        onNavigateSection(id);
      }
    });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-[76px] overflow-x-clip transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200 bg-white/90 text-[#0B1220] backdrop-blur-xl"
            : "border-b border-white/10 bg-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-12">
          {/* Left: Official Wahan India Logistics Brand Logo */}
          <a
            href={activePage === "contact" ? "/" : "#top"}
            onClick={(e) => {
              if (activePage === "contact" && onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            aria-label={BRAND_INFO.name}
            className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            <img
              src={scrolled ? "/images/wahan-logo-light.png" : "/images/wahan-logo-dark.png"}
              alt={BRAND_INFO.name}
              className="h-7 w-auto object-contain transition-opacity duration-200 sm:h-10 lg:h-11"
            />
          </a>

          {/* Center: Clean Section Links + Dedicated Contact Page */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === "home" && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`/${link.href}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    scrolled
                      ? isActive
                        ? "text-[#D9381E]"
                        : "text-slate-600 hover:text-[#0B1220]"
                      : isActive
                        ? "text-white"
                        : "text-white/85 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-[#D9381E] transition-transform duration-200 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateContact) {
                  onNavigateContact();
                } else {
                  onRequestQuote();
                }
              }}
              className={`relative py-1 text-sm font-medium transition-colors ${
                scrolled
                  ? activePage === "contact"
                    ? "text-[#D9381E]"
                    : "text-slate-600 hover:text-[#0B1220]"
                  : activePage === "contact"
                    ? "text-white"
                    : "text-white/85 hover:text-white"
              }`}
            >
              Contact
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-[#D9381E] transition-transform duration-200 ${
                  activePage === "contact" ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          </nav>

          {/* Right: Track + Get a Quote */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => onOpenTracker()}
              className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                scrolled
                  ? "border-slate-300 bg-white text-[#0B1220] hover:border-slate-400 hover:bg-slate-50"
                  : "border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/15"
              }`}
            >
              Track
            </button>
            <ArrowButton variant="signal" size="sm" onClick={onRequestQuote}>
              Get a Quote
            </ArrowButton>
          </div>

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => onOpenTracker()}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                scrolled
                  ? "border-slate-300 text-[#0B1220]"
                  : "border-white/30 bg-white/10 text-white"
              }`}
            >
              Track
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                scrolled ? "border-slate-300 text-[#0B1220]" : "border-white/30 text-white"
              }`}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Scroll Progress Line */}
        {scrolled && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#D9381E]"
            style={{ scaleX: smoothProgress }}
          />
        )}
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-[#0B1220]/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              aria-label="Mobile Navigation"
              className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-white p-6 text-slate-900 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <img
                    src="/images/wahan-logo-light.png"
                    alt={BRAND_INFO.name}
                    className="h-9 w-auto object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                <ul className="mt-6 divide-y divide-slate-100">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.05 + idx * 0.04,
                        ease: EASE_EDITORIAL,
                      }}
                    >
                      <a
                        href={`/${link.href}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }}
                        className="flex items-center justify-between py-4 font-display text-lg font-semibold text-slate-900 transition-colors hover:text-[#D9381E]"
                      >
                        <span>{link.label}</span>
                        <span className="tabular-nums text-xs text-slate-400">0{idx + 1}</span>
                      </a>
                    </motion.li>
                  ))}
                  <li>
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        document.body.style.overflow = "";
                        setMobileOpen(false);
                        if (onNavigateContact) {
                          onNavigateContact();
                        } else {
                          onRequestQuote();
                        }
                      }}
                      className="flex items-center justify-between py-4 font-display text-lg font-semibold text-slate-900 transition-colors hover:text-[#D9381E]"
                    >
                      <span>Contact</span>
                      <span className="tabular-nums text-xs text-slate-400">05</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTracker();
                  }}
                  className="w-full cursor-pointer rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-800"
                >
                  Track Consignment
                </button>
                <ArrowButton
                  variant="signal"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    document.body.style.overflow = "";
                    setMobileOpen(false);
                    onRequestQuote();
                  }}
                >
                  Get a Quote
                </ArrowButton>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
