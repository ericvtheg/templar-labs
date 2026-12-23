// Versions 10 and up: Emma's PDF, then each round of her notes on it. editions.ts
// says what each version has. They start from version 8, which stays as it was.
// The layout styles are v7's and v8's. v10.css adds the rest of versions 10 to 13,
// v14.css that of 14 to 17, v18.css that of 18 to 20, v21.css that of 21 and 22,
// v23.css that of 23 to 31, and v32.css what came after.

import "../v7/v7.css";
import "../v8/v8.css";
import "./v10.css";
import "./v14.css";
import "./v18.css";
import "./v21.css";
import "./v23.css";
import "./v32.css";

import { Fragment, type ReactNode, useEffect, useRef } from "react";
import bouquet from "../assets/round-3/bouquet.webp";
import dayFriday from "../assets/round-3/day-friday.webp";
import daySaturday from "../assets/round-3/day-saturday.webp";
import letter from "../assets/round-3/letter.webp";
import lily from "../assets/round-3/lily.webp";
import tagline from "../assets/round-3/tagline.webp";
import faqFlowers from "../assets/round-4/faq-flowers.webp";
import faqFlowersLime from "../assets/round-6/faq-flowers.webp";
import dressCode1 from "../assets/round-14/dress-code-1.webp";
import dressCode2 from "../assets/round-14/dress-code-2.webp";
import letterAnyQuestions from "../assets/round-14/letter.webp";
import { FaqAccordion } from "../canva/FaqAccordion.tsx";
import { type PageId, pageById } from "../content/pages.ts";
import { heroPhoto } from "../content/photos.ts";
import {
  type Activity,
  couple,
  dressCodeExamples,
  faq,
  guestEvents,
  home,
  registry,
  type ScheduleEvent,
  schedule,
  stay,
  thingsToDo,
  travel,
} from "../content/site.ts";
import { pdfDelanoIntro, pdfHotelNotes } from "../content/site-pdf.ts";
import { round6FaqItems } from "../content/site-round-6.ts";
import { round7FaqItems, round7Hotels } from "../content/site-round-7.ts";
import { round8FaqItems } from "../content/site-round-8.ts";
import { round9FaqItems, round9StayIntro } from "../content/site-round-9.ts";
import { round12Hotels } from "../content/site-round-12.ts";
import {
  round13FaqItems,
  round13GettingAround,
  round13Letter,
  round13WeddingName,
} from "../content/site-round-13.ts";
import { round14RegistryNote } from "../content/site-round-14.ts";
import { BookButton, useCurrentPage } from "../shared/chrome.tsx";
import { usePageTitle } from "../shared/hooks.ts";
import { photoUrl } from "../shared/photoFiles.ts";
import { useVariant } from "../v4/V4Layout.tsx";
import { Swaying, Written } from "../v8/motion.tsx";
import { activityPhoto } from "../v8/photos.ts";
import { useEdition } from "./edition.ts";
import { PenTagline, Squiggle } from "./motion.tsx";

/** Emma's handwritten day lines, by event. */
const dayLettering: Record<string, string> = {
  "welcome-party": dayFriday,
  wedding: daySaturday,
};

/** One of Emma's handwritten phrases. The words stay in the page for screen readers. */
function Handwriting({ src, text, className }: { src: string; text: string; className: string }) {
  return (
    <p className={className}>
      <img src={src} alt="" />
      <span className="sr-only">{text}</span>
    </p>
  );
}

/** Names the browser tab after the page, and the couple in the version's order. */
function useTabTitle(page: PageId): void {
  const { tabNames } = useEdition();
  const names =
    tabNames === "eric-first" ? [couple.second, couple.first] : [couple.first, couple.second];
  usePageTitle(pageById(page).title, names.join(" & "));
}

/* ---------- Home ---------- */

function Event({ event }: { event: ScheduleEvent }) {
  const { addressLine, saturday } = useEdition();
  const day = dayLettering[event.id];
  // From version 32 on, Saturday is "Wedding Day" over "Ceremony & Reception".
  const weddingDay = saturday === "wedding-day";
  const name = event.id === "wedding" && !weddingDay ? round13WeddingName : event.name;

  return (
    <article className="v7-event">
      {day ? (
        <Handwriting src={day} text={event.day} className="v7-day" />
      ) : (
        <p className="v7-event__line">{event.day}</p>
      )}
      <h3 className="v7-event__line">{name}</h3>
      {weddingDay && event.subtitle && <p className="v7-event__line">{event.subtitle}</p>}
      {event.time && <p className="v7-event__line">{event.time}</p>}
      {event.notes.map((note) => (
        <p key={note} className="v7-event__note">
          {note}
        </p>
      ))}
      {event.details && <p className="v7-event__details">{event.details}</p>}
      {event.venueAnnounced && (
        <p className="v7-event__venue">
          <span className="v7-event__line">{event.venue.name}</span>
          <a
            className={addressLine ? "v7-event__line v21-address" : "v7-event__line"}
            href={event.venue.mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            {event.venue.address}
          </a>
          {event.venueNote && <span className="v7-event__note">{event.venueNote}</span>}
        </p>
      )}
    </article>
  );
}

function ScheduleSection({ headingAs: Heading }: { headingAs: "h1" | "h2" }) {
  const { scheduleSquiggle } = useEdition();

  return (
    <section className="v7-section">
      <Heading className="v7-heading">{schedule.title}</Heading>
      <div className={scheduleSquiggle ? "v7-events v14-events" : "v7-events"}>
        {guestEvents.map((event, index) => (
          <Fragment key={event.id}>
            {scheduleSquiggle && index > 0 && <Squiggle />}
            <Event event={event} />
          </Fragment>
        ))}
      </div>
    </section>
  );
}

export function Home() {
  useTabTitle("home");
  const { photo: withUs } = useVariant();
  const edition = useEdition();
  // From version 32 on, the letter ends with Emma's rewording, set in her handwriting font.
  const reworded = edition.letterEnd === "any-questions";
  const words = reworded ? home.letter : round13Letter;
  const letterArt = reworded ? letterAnyQuestions : letter;
  const letterText = [words.greeting, ...words.paragraphs].join(" ");
  // Without the picture the letter stands alone. Emma asked for no placeholders, and
  // from version 14 on there is no photo at all.
  const photo = withUs ? photoUrl(heroPhoto) : null;
  const [first, second] =
    edition.names === "eric-first" ? [couple.second, couple.first] : [couple.first, couple.second];

  return (
    <div className="v7-page">
      <section className="v7-hero">
        <div className="v7-hero__text">
          <h1 className="v7-names">
            <span>{first}</span> <span>&amp;</span> <span>{second}</span>
          </h1>
          <div>
            {edition.tagline === "pen" ? (
              <PenTagline text={home.tagline} className="v7-tagline" />
            ) : (
              <Written src={tagline} text={home.tagline} className="v7-tagline" />
            )}
            <p className="v7-date">{couple.date}</p>
          </div>
        </div>
        {edition.bouquet === "still" ? (
          <img className="v7-hero__art" src={bouquet} alt="" />
        ) : (
          <Swaying src={bouquet} className="v7-hero__art v8-bloom" amount={0.7} seconds={8} />
        )}
      </section>

      {photo === null ? (
        <section className="v7-letter v8-letter--alone">
          <Handwriting src={letterArt} text={letterText} className="v7-letter__text" />
        </section>
      ) : (
        <section className="v7-letter">
          <figure className="v7-photo">
            <img src={photo} alt={heroPhoto.alt} style={{ objectPosition: heroPhoto.focal }} />
          </figure>
          <Handwriting src={letterArt} text={letterText} className="v7-letter__text" />
        </section>
      )}

      <ScheduleSection headingAs="h2" />
    </div>
  );
}

export function Schedule() {
  useTabTitle("schedule");

  return (
    <div className="v7-page">
      <ScheduleSection headingAs="h1" />
    </div>
  );
}

/* ---------- Travel ---------- */

const hotelNotes = {
  none: "v10-hotel__notes",
  "lined-up": "v10-hotel__notes v15-notes",
  centered: "v10-hotel__notes v16-notes",
};

export function Travel() {
  const { page } = useCurrentPage();
  const stayRef = useRef<HTMLElement>(null);
  const edition = useEdition();
  useTabTitle(page === "stay" ? "stay" : "travel");
  const [flight, around] = travel.sections;
  const aroundLines = edition.gettingAround === "by-car" ? around.paragraphs : round13GettingAround;
  const hotels =
    edition.hotels === "all-linked"
      ? stay.hotels
      : edition.hotels === "linked"
        ? round12Hotels
        : round7Hotels;

  // /stay is the hotels half of this page.
  useEffect(() => {
    if (page === "stay") {
      stayRef.current?.scrollIntoView({ block: "start" });
    }
  }, [page]);

  return (
    <div className="v7-page">
      <section className="v7-section">
        <h1 className="v7-heading">{travel.title}</h1>
        <div className="v7-columns v8-columns">
          {flight && (
            <section className="v7-column">
              <h2 className="v7-label">{flight.label}</h2>
              {flight.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
          )}
          {/* Upright between the columns on a wide screen, level between them on a phone. */}
          <Squiggle vertical className="v8-columns__upright" />
          <Squiggle className="v8-columns__level" />
          {around && (
            <section className="v7-column">
              <h2 className="v7-label">{around.label}</h2>
              {aroundLines.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
          )}
        </div>
      </section>

      {/* The line Emma asked for, between Getting around and the hotels. */}
      <Squiggle className="v8-divider" />

      <section ref={stayRef} className="v7-section v7-stay v8-stay">
        <h2 className="v7-heading">{stay.title}</h2>
        <p
          className={
            edition.hotelsIntro === "own-lines" ? "v7-stay__intro v21-intro" : "v7-stay__intro"
          }
          data-rate={edition.groupRateLine === "plain" ? undefined : edition.groupRateLine}
        >
          {(edition.hotelsFirstLine === "these-hotels" ? stay.intro : round9StayIntro).map(
            (line) => (
              <span key={line}>{line} </span>
            ),
          )}
        </p>
        <ul className="v10-hotels" data-roomy={edition.roomyHotels ? "true" : undefined}>
          {hotels.map((hotel, index) => (
            <li key={hotel.id} className="v10-hotel">
              {index > 0 && <Squiggle className="v8-hotel__rule" />}
              <p className="v10-hotel__intro">
                {hotel.id === "home2-suites" && edition.delanoIntro === "pdf"
                  ? pdfDelanoIntro
                  : hotel.intro}
              </p>
              <h3 className="v10-hotel__name">{hotel.name.join(" ")}</h3>
              <a className="v7-hotel__address" href={hotel.mapUrl} target="_blank" rel="noreferrer">
                {hotel.address}
              </a>
              <ul className={hotelNotes[edition.hotelBullets]}>
                {(edition.hotels === "pdf" ? pdfHotelNotes[hotel.id] : hotel.notes).map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <div className="v7-hotel__book">
                <BookButton hotel={hotel} label="Book" className="v10-button" />
                {edition.bookBy && (
                  <span className="v10-button-note v26-book-by">{stay.bookBy}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ---------- FAQ and Things to Do ---------- */

/** The FAQ before the question about the RSVP. */
const earlierFaqItems = {
  "indoor-or-outdoors": round6FaqItems,
  "dress-code": round7FaqItems,
  "dress-code-period": round8FaqItems,
};

/** The answers whose first line Emma asked for in bold, on a line of its own. */
const boldFirstLines = new Set<string>(
  faq.items.filter((item) => "boldFirstLine" in item).map((item) => item.id),
);

/** One line of an answer, as versions before 23 have it. */
function plainLine(_id: string, _index: number, text: string): ReactNode {
  return text;
}

/** Emma's pictures of outfits, by file. */
const examplePictures: Record<(typeof dressCodeExamples)[number]["file"], string> = {
  "dress-code-1.webp": dressCode1,
  "dress-code-2.webp": dressCode2,
};

/** The answers her pictures of outfits follow: the dress code's. */
const withExamples = new Set<string>(
  faq.items.filter((item) => "examples" in item).map((item) => item.id),
);

/** Her pictures under the dress code answer, from version 32 on. */
function examples(id: string): ReactNode {
  if (!withExamples.has(id)) {
    return null;
  }
  return (
    <div className="v32-examples">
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
  );
}

/** One line of an answer, in the FAQ of version 23 and up. */
function answerLine(id: string, index: number, text: string): ReactNode {
  return index === 0 && boldFirstLines.has(id) ? <strong>{text}</strong> : text;
}

type SplitProps = {
  title: string;
  flowers: string;
  /** How much of the drawing sways. See Swaying. */
  sways: number;
  seconds: number;
  className?: string;
  children: ReactNode;
};

/**
 * A heading and a list, with one of Emma's flower drawings: beside the list, or
 * growing from the bottom left corner of the page.
 */
function Split({ title, flowers, sways, seconds, className = "", children }: SplitProps) {
  const { flowers: placement, otherFlowers } = useEdition();
  const atBottom = placement === "bottom";
  const place = atBottom ? "v10-ground__art" : "v7-split__art";

  return (
    <div className={atBottom ? "v7-page v10-ground" : "v7-page"}>
      <section className={`v7-section v7-split ${className}`}>
        <h1 className="v7-heading">{title}</h1>
        {otherFlowers === "still" ? (
          // The same box as Swaying, with one picture that does not move.
          <div className={`v8-sway ${place}`} aria-hidden="true">
            <img src={flowers} alt="" />
          </div>
        ) : (
          <Swaying src={flowers} className={`${place} v8-grow`} sways={sways} seconds={seconds} />
        )}
        <div className="v7-split__list">{children}</div>
      </section>
    </div>
  );
}

export function Faq() {
  useTabTitle("faq");
  const { faqLeaves, grassNote, rsvpQuestion, petals, faqOn22, faqOn31 } = useEdition();
  const flowers = faqLeaves === "lime" ? faqFlowersLime : faqFlowers;
  const earlier = rsvpQuestion ? round9FaqItems : earlierFaqItems[grassNote];
  const items = faqOn31 ? faq.items : faqOn22 ? round13FaqItems : earlier;

  return (
    <Split
      title={faq.title}
      flowers={flowers}
      sways={0.68}
      seconds={7.5}
      className={petals === "round" ? "v21-petals" : ""}
    >
      <FaqAccordion
        items={items}
        prefix="v7"
        paragraph={faqOn22 ? answerLine : plainLine}
        divider={<Squiggle />}
        firstOpen={!faqOn31}
        after={faqOn31 ? examples : undefined}
      />
    </Split>
  );
}

function Thing({ activity, withPhoto }: { activity: Activity; withPhoto: boolean }) {
  const photo = withPhoto && !activity.photo.ofUs ? activityPhoto(activity) : null;

  return (
    <section className={withPhoto ? "v8-thing" : "v8-thing v10-thing--text"}>
      <div className="v8-thing__text">
        <h2>{activity.title}</h2>
        <p>{activity.text}</p>
      </div>
      <Squiggle />
      {photo !== null && (
        <figure className="v8-thing__photo">
          <img src={photo} alt={activity.photo.alt} loading="lazy" />
        </figure>
      )}
    </section>
  );
}

export function ThingsToDo() {
  useTabTitle("things-to-do");
  const { thingPhotos, flowers } = useEdition();

  return (
    <Split
      title={thingsToDo.title}
      flowers={lily}
      sways={0.74}
      seconds={6.5}
      className={flowers === "beside" ? "v8-things" : ""}
    >
      {thingsToDo.activities.map((activity) => (
        <Thing key={activity.id} activity={activity} withPhoto={thingPhotos} />
      ))}
      <ul className="v7-food">
        {thingsToDo.food.map((group) => (
          <li key={group.id}>
            {group.label}: {group.places.join(", ")}
          </li>
        ))}
      </ul>
    </Split>
  );
}

/* ---------- Registry ---------- */

/** From version 32 on. Emma asked for it to say that it is coming soon. */
export function Registry() {
  useTabTitle("registry");
  const { comingSoon } = useEdition();
  const note = comingSoon === "exclaimed" ? registry.note : round14RegistryNote;

  return (
    <div className="v7-page">
      <section className="v7-section v32-registry">
        <h1 className="v7-heading">{registry.title}</h1>
        <p className="v32-registry__note">{note}</p>
      </section>
    </div>
  );
}
