import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, type HTMLMotionProps } from "framer-motion";

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;
export const EASE_TACTILE = [0.22, 1, 0.36, 1] as const;
export const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

interface MaskedHeadingProps {
  lines: readonly string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function MaskedHeading({
  lines,
  as = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: MaskedHeadingProps) {
  const shouldReduce = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.05em]">
          <motion.span
            className="block"
            initial={shouldReduce ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0.001 }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: VIEWPORT_ONCE,
                })}
            transition={{
              duration: shouldReduce ? 0 : 0.75,
              delay: shouldReduce ? 0 : delay + index * 0.08,
              ease: EASE_EDITORIAL,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface RevealBlockProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  immediate?: boolean;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  yOffset = 14,
  immediate = false,
  ...rest
}: RevealBlockProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: VIEWPORT_ONCE,
          })}
      transition={{
        duration: shouldReduce ? 0 : 0.65,
        delay: shouldReduce ? 0 : delay,
        ease: EASE_EDITORIAL,
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface ArrowButtonProps {
  children: ReactNode;
  variant?: "signal" | "navy" | "ghost-dark" | "outline-light";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

export function ArrowButton({
  children,
  variant = "signal",
  size = "md",
  className = "",
  onClick,
  href,
  type = "button",
  disabled = false,
  external = false,
  ariaLabel,
}: ArrowButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-[13px]",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm",
  }[size];

  const variantClasses = {
    signal:
      "bg-[#D9381E] text-white border border-[#D9381E] hover:bg-[#B92D16] hover:border-[#B92D16]",
    navy: "bg-[#0B1220] text-white border border-[#0B1220] hover:bg-[#D9381E] hover:border-[#D9381E]",
    "ghost-dark":
      "bg-white/5 text-white border border-white/25 hover:border-white/50 hover:bg-white/10",
    "outline-light":
      "bg-white text-[#0F172A] border border-slate-300 hover:border-[#0B1220] hover:bg-[#0B1220] hover:text-white",
  }[variant];

  const sharedClass = `group relative inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`;

  const innerContent = (
    <>
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden="true"
        className="relative z-10 inline-flex h-4 w-4 items-center justify-center overflow-hidden"
      >
        <span className="inline-block transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[150%]">
          →
        </span>
        <span className="absolute -translate-x-[150%] transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0">
          →
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={sharedClass}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={sharedClass}
    >
      {innerContent}
    </button>
  );
}

interface CountUpMetricProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

export function CountUpMetric({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const shouldReduce = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(shouldReduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduce) {
      setDisplayValue(value);
      return;
    }

    let rafId = 0;
    const durationMs = 750;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(value * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, shouldReduce]);

  const formatted =
    decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
