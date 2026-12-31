import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import dressCode1 from "./assets/round-14/dress-code-1.webp";
import dressCode2 from "./assets/round-14/dress-code-2.webp";
import { dressCodeExamples, type FaqItem, faq } from "./content/site.ts";
import { Squiggle } from "./motion.tsx";

/** Emma's pictures of outfits, by file. */
const examplePictures: Record<(typeof dressCodeExamples)[number]["file"], string> = {
  "dress-code-1.webp": dressCode1,
  "dress-code-2.webp": dressCode2,
};

function Answer({ item }: { item: FaqItem }) {
  return (
    <div className="faq__body">
      {item.answer.map((text, index) => (
        <p key={text}>{index === 0 && "boldFirstLine" in item ? <strong>{text}</strong> : text}</p>
      ))}
      {"examples" in item && (
        <div className="faq__examples">
          {dressCodeExamples.map((picture) => (
            <img
              key={picture.file}
              src={examplePictures[picture.file]}
              width={picture.width}
              height={picture.height}
              alt={picture.alt}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * The FAQ: click a question to see its answer. Every answer starts closed and one is
 * open at a time. A small cosmos flower blooms beside the open question.
 */
export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);
  const base = useId();

  return (
    <div>
      {faq.items.map((item) => {
        const open = item.id === openId;
        const questionId = `${base}-q-${item.id}`;
        const answerId = `${base}-a-${item.id}`;
        return (
          <section key={item.id} className="faq__item">
            <h2>
              <button
                type="button"
                id={questionId}
                aria-expanded={open}
                aria-controls={answerId}
                onClick={() => setOpenId(open ? null : item.id)}
              >
                <span className="faq__flower" aria-hidden="true" />
                <span>{item.question}</span>
                <span className="faq__mark" aria-hidden="true" />
              </button>
            </h2>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  className="faq__answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Answer item={item} />
                </motion.div>
              )}
            </AnimatePresence>
            <Squiggle />
          </section>
        );
      })}
    </div>
  );
}
