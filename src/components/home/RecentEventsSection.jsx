"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import * as eventService from "@/services/eventService";
import { EventGrid } from "@/components/events/EventGrid";
import { EventCardSkeleton } from "@/components/ui/EventCardSkeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";

export const RecentEventsSection = () => {
  const searchParams = useSearchParams();
  const selectedType = searchParams.get("type") || "All";

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadEvents =
      eventService.fetchUpcomingEvents ||
      eventService.fetchRecentUpcomingEvents;

    loadEvents({})
      .then((data) => {
        if (!ignore) {
          setEvents(Array.isArray(data) ? data : []);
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

  const filteredEvents = useMemo(() => {
    const matching =
      selectedType === "All"
        ? events
        : events.filter((event) => {
            const category = event.eventType || event.type || "";
            return (
              category.toLowerCase().trim() ===
              selectedType.toLowerCase().trim()
            );
          });

    return matching.slice(0, 6);
  }, [events, selectedType]);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setRetryCount((prev) => prev + 1);
  };

  return (
    <section
      id="recent-events"
      className="scroll-mt-32 border-y border-line bg-surface-alt/60 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Upcoming Initiatives
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {selectedType === "All"
                ? "Recent Upcoming Events"
                : `${selectedType} Events`}
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              {selectedType === "All"
                ? "The next six community-service events open for volunteers."
                : `Showing upcoming ${selectedType.toLowerCase()} initiatives open for volunteers.`}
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
          ) : filteredEvents.length === 0 ? (
            <EmptyState
              title={
                selectedType === "All"
                  ? "No upcoming events scheduled yet"
                  : `No upcoming ${selectedType} events right now`
              }
              description={
                selectedType === "All"
                  ? "Be the first community organizer to publish an upcoming cleanup, plantation, or donation drive."
                  : `There are currently no scheduled events under ${selectedType}. Reset to All or publish a new event.`
              }
              actionLabel={
                selectedType === "All" ? "Create First Event" : "Show All Events"
              }
              actionHref={selectedType === "All" ? "/create-event" : "/"}
            />
          ) : (
            <EventGrid events={filteredEvents} />
          )}
        </div>
      </div>
    </section>
  );
};