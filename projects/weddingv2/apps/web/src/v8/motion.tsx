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

// A single continuous, unevenly looped pen stroke inspired by Emma's reference.
// Unlike a tiled sine wave, the curls vary in size, direction and spacing.
const loopingLine = [
  "M 7 28",
  "C 40 12 76 5 111 16",
  "C 132 23 145 39 134 40",
  "C 121 41 129 20 144 17",
  "C 170 7 181 32 209 31",
  "C 236 30 245 4 230 5",
  "C 211 6 212 40 239 41",
  "C 264 44 287 25 280 17",
  "C 274 9 262 18 269 27",
  "C 278 39 302 28 320 18",
  "C 349 2 386 10 404 22",
  "C 425 38 414 44 407 36",
  "C 396 21 413 13 436 19",
  "C 474 31 501 36 526 26",
  "C 545 18 537 7 529 13",
  "C 518 23 537 30 558 26",
  "C 580 23 599 15 613 21",
].join(" ");

/** A looping line that draws on first entry, then stays completely still. */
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
          <path d={loopingLine} pathLength="1" />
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
