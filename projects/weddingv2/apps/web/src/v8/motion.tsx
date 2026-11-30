// The moving parts of versions 8 and 9: squiggly lines, swaying flowers and
// handwriting that writes itself. All of it stops for people who ask their
// device for reduced motion. The styles are in v8.css.

import { type CSSProperties, useEffect, useRef, useState } from "react";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True once the element has scrolled into view. It stays true after that. */
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, inView] as const;
}

type SquiggleProps = { className?: string; vertical?: boolean };

// Original brush silhouette inspired by Emma's latest reference: three shallow,
// uneven waves, pressure-varying thickness and tapered ends, without any loops.
const brushWave = [
  "M 8 29",
  "C 23 20 43 19 58 12",
  "C 75 6 90 6 106 11",
  "C 125 17 136 27 158 29",
  "C 184 33 208 24 229 19",
  "L 234 18 231 17",
  "C 250 12 265 13 284 18",
  "C 306 23 329 30 354 29",
  "C 378 30 401 25 420 19",
  "C 442 12 456 12 474 18",
  "C 493 24 511 29 532 27",
  "C 553 27 577 21 612 14",
  "L 606 21",
  "C 581 32 554 40 533 40",
  "C 509 40 491 31 473 27",
  "C 453 21 442 21 423 27",
  "L 416 30 418 28",
  "C 402 36 380 43 354 42",
  "C 326 42 303 34 282 29",
  "C 261 24 247 24 229 29",
  "C 205 36 181 44 157 38",
  "C 132 34 121 23 104 18",
  "C 88 13 76 13 60 18",
  "C 40 24 24 29 8 29",
  "Z",
].join(" ");

/** A painted wave that reveals on first entry, then stays completely still. */
export function Squiggle({ className, vertical = false }: SquiggleProps) {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={className ? `v8-squiggle ${className}` : "v8-squiggle"}
      data-vertical={vertical ? "true" : undefined}
      data-in={inView ? "true" : undefined}
      aria-hidden="true"
    >
      <svg
        viewBox={vertical ? "0 0 48 620" : "0 0 620 48"}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g transform={vertical ? "translate(48 0) rotate(90)" : undefined}>
          <path d={brushWave} />
        </g>
      </svg>
    </div>
  );
}

type SwayingProps = {
  src: string;
  className?: string;
  /**
   * How much of the drawing sways, measured from its top, from 0 to 1. Anything
   * below (a planter box, a log) stays still. 1 sways the whole drawing.
   */
  sways?: number;
  /** How far it leans, relative to the default. */
  amount?: number;
  /** Seconds for one lean, so drawings on a page do not move in step. */
  seconds?: number;
};

/**
 * One of Emma's flower drawings, swaying as if in a light breeze. The drawing is
 * shown twice: a still copy for the base, and a moving copy for the flowers,
 * which bend from the line where the two meet.
 */
export function Swaying({ src, className, sways = 1, amount = 1, seconds = 7 }: SwayingProps) {
  const vars = {
    "--sways": `${sways * 100}%`,
    "--lean": amount,
    "--sway-time": `${seconds}s`,
  } as CSSProperties;

  return (
    <div className={className ? `v8-sway ${className}` : "v8-sway"} style={vars} aria-hidden="true">
      <img className="v8-sway__still" src={src} alt="" />
      <img className="v8-sway__moving" src={src} alt="" />
    </div>
  );
}

type WrittenProps = { src: string; text: string; className?: string };

/**
 * A handwritten phrase that writes itself, word by word, when the page opens.
 * The words stay in the page for screen readers.
 */
export function Written({ src, text, className }: WrittenProps) {
  return (
    <p className={className ? `v8-written ${className}` : "v8-written"}>
      <img src={src} alt="" />
      <span className="sr-only">{text}</span>
    </p>
  );
}
