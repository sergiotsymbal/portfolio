"use client";

import { useRef, useState } from "react";
import type { EventItem } from "@/data/events";
import PastEventCard from "./PastEventCard";

const PER_PAGE = 6;
const STAGGER_MS = 70;

/** «Колишні події» toggle with a grid of past events, paged like the blog. */
export default function PastEvents({ events }: { events: EventItem[] }) {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(1);
  const ref = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(events.length / PER_PAGE);
  const visible = events.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const toggle = () => {
    setExpanded(!expanded);
    setPage(1);
  };

  const goToPage = (p: number) => {
    setPage(p);
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={ref} className="mt-12 flex flex-col items-center gap-8 scroll-mt-28">
      <button
        onClick={toggle}
        aria-expanded={expanded}
        aria-controls="past-events"
        className="px-8 py-4 gaudi-organic-radius-1 border-2 border-gold text-gold font-bold uppercase text-xs tracking-widest hover:gaudi-gold-bg hover:text-gaudi-dark transition duration-300 shadow-lg flex items-center gap-3"
      >
        <span>{expanded ? "Згорнути колишні події" : "Колишні події"}</span>
        <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}></i>
      </button>

      {expanded && (
        <div id="past-events" className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((event, i) => (
            <PastEventCard
              key={`${page}-${event.date}-${event.title}`}
              event={event}
              className="animate-slide-down"
              style={{ animationDelay: `${i * STAGGER_MS}ms` }}
            />
          ))}
        </div>
      )}

      {expanded && totalPages > 1 && (
        <nav aria-label="Сторінки колишніх подій" className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => goToPage(p)}
              aria-current={p === page ? "page" : undefined}
              className={`w-9 h-9 gaudi-organic-radius-1 border ${p === page ? "bg-gold text-gaudi-dark border-gold font-bold" : "border-gold/40 text-gold bg-gaudi-dark hover:border-gold"} transition text-xs flex items-center justify-center`}
            >
              {p}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
