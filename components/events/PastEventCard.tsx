import { formatEventDate, type EventItem } from "@/data/events";

/** Compact card for an event that already took place: no ticket or calendar buttons. */
export default function PastEventCard({ event, className = "", style }: { event: EventItem; className?: string; style?: React.CSSProperties }) {
  return (
    <article
      className={`bg-gaudi-card border border-gold/25 hover:border-gold/60 transition-colors duration-500 gaudi-organic-radius-2 p-6 sm:p-8 flex flex-col gap-3 text-left ${className}`}
      style={style}
    >
      <span className="self-start px-3 py-1 gaudi-organic-radius-1 border border-neutral-500/40 text-neutral-400 text-[10px] font-bold uppercase tracking-widest">
        Подія відбулась
      </span>
      <h4 className="text-lg font-serif font-bold text-neutral-200">{event.title}</h4>
      <div className="space-y-1 text-xs text-neutral-400">
        <div className="flex items-center gap-2">
          <i className="fa-regular fa-calendar text-gold/70"></i>
          <time dateTime={event.time ? `${event.date}T${event.time}` : event.date}>{formatEventDate(event)}</time>
        </div>
        <div className="flex items-start gap-2">
          <i className="fa-solid fa-location-dot text-gold/70 mt-0.5"></i>
          <span>
            {event.city}, {event.venue}
          </span>
        </div>
      </div>
      <p className="text-neutral-400 text-xs font-light leading-relaxed line-clamp-4">{event.description.join(" ")}</p>
    </article>
  );
}
