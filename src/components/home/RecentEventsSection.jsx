"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fetchRecentUpcomingEvents } from "@/services/eventService";
import { EventGrid } from "@/components/events/EventGrid";
import { EventCardSkeleton } from "@/components/ui/EventCardSkeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";

export const RecentEventsSection = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    fetchRecentUpcomingEvents()
      .then((data) => {
        if (!ignore) {
          setEvents(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err?.message || "Failed to load upcoming events.");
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
    <section className="border-y border-line bg-surface-alt/60 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Upcoming Initiatives
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Recent Upcoming Events
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              The next six community-service events open for volunteers.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-card px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <span>View All Events</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10">
          {loading ? (
            <EventCardSkeleton count={6} />
          ) : error ? (
            <ErrorState
              title="Could not load recent events"
              message={error}
              onRetry={handleRetry}
            />
          ) : events.length === 0 ? (
            <EmptyState
              title="No upcoming events scheduled yet"
              description="Be the first community organizer to publish an upcoming cleanup, plantation, or donation drive."
              actionLabel="Create First Event"
              actionHref="/create-event"
            />
          ) : (
            <EventGrid events={events} />
          )}
        </div>
      </div>
    </section>
  );
};