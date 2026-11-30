// What moves in versions 10 and up: the squiggles and the tagline. Each is drawn
// once and then stays still. Nothing is drawn for people who ask their device for
// reduced motion: they see the finished lines. The styles are in v10.css.
//
// The shapes come from tools/round5.py.

import { type CSSProperties, useId, useState } from "react";
import { prefersReducedMotion, useInView } from "../v8/motion.tsx";
import { useEdition } from "./edition.ts";
import squiggles from "./squiggles.json" with { type: "json" };
import tagline from "./tagline.json" with { type: "json" };

const { brush } = squiggles;

/** Emma's brush stroke. While it is being painted, a mask follows the brush along it. */
function Brush({ painting }: { painting: boolean }) {
  const mask = useId();

  return (
    <>
      {painting && (
        <mask
          id={mask}
          maskUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={brush.width}
          height={brush.height}
        >
          <path className="v10-squiggle__pen" d={brush.middle} pathLength={1} />
        </mask>
      )}
      <g mask={painting ? `url(#${mask})` : undefined}>
        <path className="v10-squiggle__paint" d={brush.ink} transform={brush.transform} />
      </g>
    </>
  );
}

/** A thin line, drawn as one pen stroke. */
function PenLine({ line }: { line: "loops" | "flourish" }) {
  const { pen, nib } = squiggles[line];

  return (
    <path
      className="v10-squiggle__pen v10-squiggle__line"
      d={pen}
      pathLength={1}
      style={{ "--nib": nib } as CSSProperties}
    />
  );
}

type SquiggleProps = { className?: string; vertical?: boolean };

/**
 * A hand-drawn line, in place of a straight rule. It draws itself when it first
 * scrolls into view, and stays still after that. It keeps its own proportions at
 * every width, so it is never stretched.
 */
export function Squiggle({ className, vertical = false }: SquiggleProps) {
  const { squiggle } = useEdition();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [drawn, setDrawn] = useState(prefersReducedMotion);
  const { width, height } = squiggles[squiggle];

  return (
    <div
      ref={ref}
      className={className ? `v10-squiggle ${className}` : "v10-squiggle"}
      data-line={squiggle}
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
          {squiggle === "brush" ? <Brush painting={!drawn} /> : <PenLine line={squiggle} />}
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
export function PenTagline({ text, className }: { text: string; className?: string }) {
  const id = useId();
  const { penSpeed } = useEdition();
  const [written, setWritten] = useState(prefersReducedMotion);
  const [x, y, width, height] = tagline.viewBox.split(" ");

  return (
    <p className={className ? `v10-written ${className}` : "v10-written"}>
      <svg
        viewBox={tagline.viewBox}
        data-state={written ? "written" : "writing"}
        data-quick={penSpeed > 1 ? penSpeed : undefined}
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
                      className="v10-written__pen"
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
                className="v10-written__ink"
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
