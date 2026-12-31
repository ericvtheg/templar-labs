// What moves: the squiggles and the tagline. Each is drawn once and then stays still.
// Nothing is drawn for people who ask their device for reduced motion: they see the
// finished lines. The tagline's letters come from tools/round5.py. The squiggle is the
// one from the first wedding website, which Emma picked.

import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import squiggle from "./squiggle.json" with { type: "json" };
import tagline from "./tagline.json" with { type: "json" };

/** How many times faster than a hand the pen writes the tagline. It takes 1.4 seconds. */
const penSpeed = 4;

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

/**
 * A hand-drawn line, in place of a straight rule. It draws itself when it first
 * scrolls into view, and stays still after that. It keeps its own proportions at
 * every width, so it is never stretched.
 */
export function Squiggle({ className, vertical = false }: SquiggleProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [drawn, setDrawn] = useState(prefersReducedMotion);
  const { width, height, pen } = squiggle;

  return (
    <div
      ref={ref}
      className={className ? `squiggle ${className}` : "squiggle"}
      data-vertical={vertical ? "true" : undefined}
      data-state={drawn ? "drawn" : inView ? "drawing" : "waiting"}
      onAnimationEnd={() => setDrawn(true)}
      aria-hidden="true"
    >
      <svg
        viewBox={vertical ? `0 0 ${height} ${width}` : `0 0 ${width} ${height}`}
        aria-hidden="true"
        focusable="false"
      >
        <g transform={vertical ? `translate(${height} 0) rotate(90)` : undefined}>
          <path className="squiggle__pen" d={pen} pathLength={1} />
        </g>
      </svg>
    </div>
  );
}

const lastLetter = tagline.letters.length - 1;

/**
 * "Meet us in Kansas?", written letter by letter along the path a pen would take.
 * A mask uncovers each letter as the pen passes over it. Once the last letter is
 * written the masks go away. The words stay in the page for screen readers.
 */
export function PenTagline({ text }: { text: string }) {
  const id = useId();
  const [written, setWritten] = useState(prefersReducedMotion);
  const [x, y, width, height] = tagline.viewBox.split(" ");

  return (
    <p className="tagline">
      <svg
        viewBox={tagline.viewBox}
        data-state={written ? "written" : "writing"}
        aria-hidden="true"
        focusable="false"
      >
        {tagline.letters.map((letter, index) => {
          const mask = `${id}-${index}`;
          const last = letter.pen.length - 1;
          return (
            <g key={mask}>
              {!written && (
                <mask
                  id={mask}
                  maskUnits="userSpaceOnUse"
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                >
                  {letter.pen.map((stroke, order) => (
                    <path
                      key={stroke.at}
                      className="tagline__pen"
                      d={stroke.d}
                      pathLength={1}
                      style={
                        {
                          "--at": `${stroke.at / penSpeed}s`,
                          "--for": `${stroke.for / penSpeed}s`,
                        } as CSSProperties
                      }
                      onAnimationEnd={
                        index === lastLetter && order === last ? () => setWritten(true) : undefined
                      }
                    />
                  ))}
                </mask>
              )}
              <path
                className="tagline__ink"
                d={letter.d}
                mask={written ? undefined : `url(#${mask})`}
              />
            </g>
          );
        })}
      </svg>
      <span className="sr-only">{text}</span>
    </p>
  );
}
