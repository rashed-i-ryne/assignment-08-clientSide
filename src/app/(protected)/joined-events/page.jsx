"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  MapPin,
} from "lucide-react";
import { fetchMyJoinedEvents } from "@/services/joinService";
import { formatEventDate, formatEventDateTime } from "@/utils/date";
import { SafeImage } from "@/components/ui/SafeImage";
import { EventCardSkeleton } from "@/components/ui/EventCardSkeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";

const JoinedEventsPage = () => {
  const [joinedRecords, setJoinedRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    fetchMyJoinedEvents()
      .then((data) => {
        if (!ignore) {
          const sortedChronologically = [...data].sort((a, b) => {
            const dateA = new Date(a.event?.eventDate || 0).getTime();
            const dateB = new Date(b.event?.eventDate || 0).getTime();
            return dateA - dateB;
          });
          setJoinedRecords(sortedChronologically);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err?.message || "Unable to load your joined events.");
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [retryCount]);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setRetryCount((prev) => prev + 1);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
            Volunteer Schedule
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            My Joined Events
          </h1>
          <p className="mt-2 text-base text-ink-muted">
            Your committed community-service events, ordered chronologically by
            event date.
          </p>
        </div>

        <Link
          href="/upcoming-events"
          className="inline-flex items-center gap-2 rounded-xl bg-plum px-5 py-3 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95"
        >
          <Compass className="h-4 w-4 text-lichen" />
          <span>Browse More Events</span>
        </Link>
      </div>

      <div className="mt-10">
        {loading ? (
          <EventCardSkeleton count={3} />
        ) : error ? (
          <ErrorState
            title="Could not load joined events"
            message={error}
            onRetry={handleRetry}
          />
        ) : joinedRecords.length === 0 ? (
          <EmptyState
            title="You haven't joined any events yet"
            description="Explore upcoming community cleanups, plantation drives, and relief initiatives to sign up as a volunteer."
            actionLabel="Explore Upcoming Events"
            actionHref="/upcoming-events"
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {joinedRecords.map((record) => {
              const event = record.event;
              if (!event) return null;

              return (
                <article
                  key={record._id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/60 hover:shadow-md"
                >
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
                    <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-lichen px-2.5 py-1 text-xs font-bold text-charcoal">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Joined</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="line-clamp-2 text-lg font-bold leading-snug text-ink">
                        {event.title}
                      </h2>

                      <div className="mt-3 space-y-2 text-sm text-ink-muted">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 shrink-0 text-terracotta" />
                          <span>{formatEventDateTime(event.eventDate)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 shrink-0 text-terracotta" />
                          <span className="line-clamp-1">{event.location}</span>
                        </div>
                      </div>

                      {record.joinedAt && (
                        <p className="mt-3 text-xs text-ink-muted">
                          Signed up on {formatEventDate(record.joinedAt)}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-2">
                      <Link
                        href={`/events/${event._id}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-4 py-2.5 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-terracotta"
                      >
                        <span>View Event Details</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default JoinedEventsPage;