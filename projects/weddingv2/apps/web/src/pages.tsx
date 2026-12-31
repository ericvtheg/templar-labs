import { Fragment, type ReactNode, useEffect, useRef } from "react";
import { Link } from "react-router";
import bouquet from "./assets/round-3/bouquet.webp";
import dayFriday from "./assets/round-3/day-friday.webp";
import daySaturday from "./assets/round-3/day-saturday.webp";
import lily from "./assets/round-3/lily.webp";
import faqFlowers from "./assets/round-6/faq-flowers.webp";
import letter from "./assets/round-14/letter.webp";
import { homePhoto } from "./content/photos.ts";
import {
  couple,
  faq,
  guestEvents,
  home,
  registry,
  type ScheduleEvent,
  schedule,
  stay,
  thingsToDo,
  travel,
} from "./content/site.ts";
import { FaqAccordion } from "./FaqAccordion.tsx";
import { useCurrentPage, usePageTitle, useTabTitle } from "./hooks.ts";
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

/* ---------- Home and Schedule ---------- */

function Event({ event }: { event: ScheduleEvent }) {
  const day = dayLettering[event.id];

  return (
    <article className="event">
      {day ? (
        <Handwriting src={day} text={event.day} className="day" />
      ) : (
        <p className="event__line">{event.day}</p>
      )}
      <h3 className="event__line">{event.name}</h3>
      {event.subtitle && <p className="event__line">{event.subtitle}</p>}
      {event.time && <p className="event__line">{event.time}</p>}
      {event.details && <p className="event__details">{event.details}</p>}
      {event.venueAnnounced && (
        <p className="event__venue">
          <span className="event__line">{event.venue.name}</span>
          <a
            className="event__line link"
            href={event.venue.mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            {event.venue.address}
          </a>
        </p>
      )}
    </article>
  );
}

function ScheduleSection({ headingAs: Heading }: { headingAs: "h1" | "h2" }) {
  return (
    <section className="section">
      <Heading className="heading">{schedule.title}</Heading>
      <div className="events">
        {guestEvents.map((event, index) => (
          <Fragment key={event.id}>
            {index > 0 && <Squiggle />}
            <Event event={event} />
          </Fragment>
        ))}
      </div>
    </section>
  );
}

export function Home() {
  usePageTitle("home");
  const letterText = [home.letter.greeting, ...home.letter.paragraphs].join(" ");

  return (
    <div className="page">
      <section className="hero">
        <div className="hero__text">
          <h1 className="names">
            <span>{couple.first}</span> <span>&amp;</span> <span>{couple.second}</span>
          </h1>
          <div>
            <PenTagline text={home.tagline} />
            <p className="date">{couple.date}</p>
          </div>
        </div>
        <img className="hero__art" src={bouquet} alt="" />
      </section>

      <section className={homePhoto.url ? "letter" : "letter letter--alone"}>
        {homePhoto.url && (
          <img
            className="letter__photo"
            src={homePhoto.url}
            width={homePhoto.width}
            height={homePhoto.height}
            alt={homePhoto.alt}
          />
        )}
        <Handwriting src={letter} text={letterText} className="letter__text" />
      </section>

      <ScheduleSection headingAs="h2" />
    </div>
  );
}

export function Schedule() {
  usePageTitle("schedule");

  return (
    <div className="page">
      <ScheduleSection headingAs="h1" />
    </div>
  );
}

/* ---------- Travel ---------- */

export function Travel() {
  const atHotels = useCurrentPage() === "stay";
  const stayRef = useRef<HTMLElement>(null);
  usePageTitle(atHotels ? "stay" : "travel");
  const [flight, around] = travel.sections;

  // /stay is the hotels half of this page.
  useEffect(() => {
    if (atHotels) {
      stayRef.current?.scrollIntoView({ block: "start" });
    }
  }, [atHotels]);

  return (
    <div className="page">
      <section className="section">
        <h1 className="heading">{travel.title}</h1>
        <div className="columns">
          <section className="column">
            <h2>{flight.label}</h2>
            {flight.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
          {/* Upright between the columns on a wide screen, level between them on a phone. */}
          <Squiggle vertical className="columns__upright" />
          <Squiggle className="columns__level" />
          <section className="column">
            <h2>{around.label}</h2>
            {around.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        </div>
      </section>

      <Squiggle className="travel__divider" />

      <section ref={stayRef} className="section stay">
        <h2 className="heading">{stay.title}</h2>
        <p className="stay__intro">
          {stay.intro.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </p>
        <ul className="hotels">
          {stay.hotels.map((hotel, index) => (
            <li key={hotel.id} className="hotel">
              {index > 0 && <Squiggle className="hotel__rule" />}
              <p className="hotel__intro">{hotel.intro}</p>
              <h3 className="hotel__name">{hotel.name}</h3>
              <a
                className="hotel__address link"
                href={hotel.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                {hotel.address}
              </a>
              <ul className="hotel__notes">
                {hotel.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <div className="hotel__book">
                <a className="button" href={hotel.bookingUrl} target="_blank" rel="noreferrer">
                  {stay.bookLabel}
                  <span className="sr-only"> at {hotel.name}</span>
                </a>
                <span className="hotel__deadline">{stay.bookBy}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ---------- FAQ and Things to Do ---------- */

/**
 * A heading and a list, with one of Emma's flower drawings growing from the bottom
 * left corner of the page.
 */
function Split({
  title,
  flowers,
  children,
}: {
  title: string;
  flowers: string;
  children: ReactNode;
}) {
  return (
    <div className="page ground">
      <section className="section split">
        <h1 className="heading">{title}</h1>
        <div className="ground__art" aria-hidden="true">
          <img src={flowers} alt="" />
        </div>
        <div className="split__list">{children}</div>
      </section>
    </div>
  );
}

export function Faq() {
  usePageTitle("faq");

  return (
    <Split title={faq.title} flowers={faqFlowers}>
      <FaqAccordion />
    </Split>
  );
}

export function ThingsToDo() {
  usePageTitle("things-to-do");

  return (
    <Split title={thingsToDo.title} flowers={lily}>
      {thingsToDo.activities.map((activity) => (
        <section key={activity.id} className="thing">
          <div className="thing__text">
            <h2>{activity.title}</h2>
            <p>{activity.text}</p>
          </div>
          <Squiggle />
        </section>
      ))}
      <ul className="food">
        {thingsToDo.food.map((group) => (
          <li key={group.id}>
            {group.label}: {group.places.join(", ")}
          </li>
        ))}
      </ul>
    </Split>
  );
}

/* ---------- Registry, and any other address ---------- */

function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="page">
      <section className="section">
        <h1 className="heading">{title}</h1>
        <p className="note">{children}</p>
      </section>
    </div>
  );
}

export function Registry() {
  usePageTitle("registry");

  return <Note title={registry.title}>{registry.note}</Note>;
}

export function NotFound() {
  useTabTitle(`Page not found · ${couple.first} & ${couple.second}`);

  return (
    <Note title="Lost in the garden">
      That page does not exist.{" "}
      <Link className="link" to="/">
        Back to the homepage
      </Link>
    </Note>
  );
}
