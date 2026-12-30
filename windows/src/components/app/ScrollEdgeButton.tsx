import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useArrangeMode } from "@/lib/arrange-mode-context";

const NEAR_EDGE_PX = 24;

/**
 * One floating round button, bottom-right on every tab: a down arrow that
 * jumps to the bottom of the page, which turns into an up arrow once you're
 * there so the same button brings you straight back to the top. Hidden
 * entirely on pages short enough that there's nothing to scroll.
 */
export function ScrollEdgeButton() {
  const { on: arranging } = useArrangeMode();
  const [visible, setVisible] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const update = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const viewport = window.innerHeight;
      const scrollTop = window.scrollY;

      const scrollable = scrollHeight - viewport > NEAR_EDGE_PX * 2;
      setVisible(scrollable);
      setAtBottom(scrollTop + viewport >= scrollHeight - NEAR_EDGE_PX);
    };

    // Measure at most once per screen frame, however often events fire.
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    // Content height can change without a scroll or window-resize event —
    // opening a Settings accordion section, a tab switch, a list growing as
    // data loads. ResizeObserver catches those.
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!visible || arranging) return null;

  const goToEdge = () => {
    window.scrollTo({
      top: atBottom ? 0 : document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={goToEdge}
      aria-label={atBottom ? "Scroll to top" : "Scroll to bottom"}
      title={atBottom ? "Scroll to top" : "Scroll to bottom"}
      className={cn(
        "frost fixed right-4 z-30 grid size-12 place-items-center rounded-full border shadow-md transition-[color,background-color,border-color,box-shadow,opacity,transform] active:scale-95",
        // Sits above the bottom tab bar. While the Snacks cart bar is up
        // (SnacksTab sets data-cart-bar on <html>) it moves above that too,
        // instead of hiding underneath it.
        "bottom-[calc(6rem+env(safe-area-inset-bottom))] md:bottom-6",
        "[[data-cart-bar]_&]:bottom-[calc(9.5rem+env(safe-area-inset-bottom))] md:[[data-cart-bar]_&]:bottom-24",
      )}
    >
      {atBottom ? (
        <ChevronUp className="size-5" />
      ) : (
        <ChevronDown className="size-5" />
      )}
    </button>
  );
}
