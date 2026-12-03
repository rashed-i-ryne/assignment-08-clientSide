import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatEventDate } from "@/utils/date";

export const EventCard = ({ event }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/60 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
        <SafeImage
          src={event.thumbnailUrl}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-plum/90 px-3 py-1 text-xs font-semibold text-soft-white backdrop-blur-xs">
          {event.eventType}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="line-clamp-2 text-lg font-bold leading-snug text-ink">
            {event.title}
          </h3>

          <div className="mt-3 space-y-2 text-sm text-ink-muted">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-terracotta" />
              <span>{formatEventDate(event.eventDate)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-terracotta" />
              <span className="line-clamp-1">{event.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-2">
          <Link
            href={`/events/${event._id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-4 py-2.5 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-terracotta"
          >
            <span>View Event</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};