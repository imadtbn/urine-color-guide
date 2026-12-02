import { useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const ADSENSE_CLIENT = "ca-pub-5656416032906373";

const ADSENSE_SLOTS = {
  top: {
    slot: "7867079394",
    format: "fluid",
    layoutKey: "-fr+57+4a-dc+8g",
    responsive: undefined,
  },
  bottom: {
    slot: "3143411927",
    format: "auto",
    layoutKey: undefined,
    responsive: "true",
  },
  // Backward compatibility fallback for any inline usage
  inline: {
    slot: "3143411927",
    format: "auto",
    layoutKey: undefined,
    responsive: "true",
  },
} as const;

type AdVariant = keyof typeof ADSENSE_SLOTS;

type AdUnitProps = {
  variant?: AdVariant;
  label?: string;
  className?: string;
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdUnit({ variant = "top", label, className = "" }: AdUnitProps) {
  const { language } = useLanguage();
  const defaultLabel = label || (language === "ar" ? "إعلان" : "Advertisement");
  const pushed = useRef(false);
  const insRef = useRef<HTMLModElement>(null);
  const config = ADSENSE_SLOTS[variant] || ADSENSE_SLOTS.bottom;

  useEffect(() => {
    const ins = insRef.current;
    const container = ins?.parentElement;
    const wrapper = ins?.closest(".ad-wrap");
    if (!ins || !container) return;

    let firstFrame = 0;
    let secondFrame = 0;

    const cancelPendingFrames = () => {
      if (firstFrame) window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
      firstFrame = 0;
      secondFrame = 0;
    };

    // AdSense must not be asked to measure a hidden or zero-width slot.
    // Two animation frames ensure the container width has settled after layout.
    const schedulePush = () => {
      if (pushed.current) return;
      cancelPendingFrames();

      firstFrame = window.requestAnimationFrame(() => {
        const firstWidth = container.clientWidth;
        secondFrame = window.requestAnimationFrame(() => {
          const currentWidth = container.clientWidth;
          const insWidth = ins.getBoundingClientRect().width;
          const style = window.getComputedStyle(container);
          const visible =
            ins.isConnected &&
            ins.getClientRects().length > 0 &&
            style.display !== "none" &&
            style.visibility !== "hidden";

          if (
            pushed.current ||
            !visible ||
            firstWidth < 120 ||
            currentWidth < 120 ||
            insWidth < 120 ||
            Math.abs(currentWidth - firstWidth) > 1
          ) {
            return;
          }

          try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
            pushed.current = true;
          } catch {
            // Keep the slot eligible for a later resize/reveal retry.
          }
        });
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedulePush)
        : undefined;
    resizeObserver?.observe(container);
    if (wrapper) resizeObserver?.observe(wrapper);

    const mutationObserver = new MutationObserver(schedulePush);
    mutationObserver.observe(wrapper || container, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    window.addEventListener("resize", schedulePush, { passive: true });
    schedulePush();

    return () => {
      cancelPendingFrames();
      resizeObserver?.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("resize", schedulePush);
    };
  }, []);

  return (
    <aside
      className={`ad-wrap ad-wrap--${variant} ${className}`}
      aria-label={defaultLabel}
    >
      <div className="ad-label">{defaultLabel}</div>
      <div className="ad-container">
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={config.slot}
          data-ad-format={config.format}
          {...(config.layoutKey ? { "data-ad-layout-key": config.layoutKey } : {})}
          {...(config.responsive ? { "data-full-width-responsive": config.responsive } : {})}
        />
      </div>
    </aside>
  );
}

export { ADSENSE_CLIENT, ADSENSE_SLOTS };
