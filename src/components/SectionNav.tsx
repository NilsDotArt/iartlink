import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

/**
 * Floating arrow that smooth-scrolls to the next anchored section.
 * Sections opt in with the `data-section-anchor` attribute.
 */
export function SectionNav() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const update = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section-anchor]"));
      const next = sections.find((el) => el.getBoundingClientRect().top > 40);
      setHidden(!next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goNext = () => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section-anchor]"));
    const next = sections.find((el) => el.getBoundingClientRect().top > 40);
    if (!next) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    next.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <button
      type="button"
      onClick={goNext}
      aria-label="Go to next section"
      className={`btn-cta px-0! fixed bottom-28 right-6 z-40 hidden size-12 items-center justify-center rounded-full shadow-frame transition-opacity duration-300 md:flex ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <ArrowDown className="size-5" aria-hidden="true" />
    </button>
  );
}
