"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { EVENT_TYPES } from "@/constants/eventTypes";
import { fetchUpcomingEvents } from "@/services/eventService";
import { isFutureEventDate } from "@/utils/date";
import { EventGrid } from "@/components/events/EventGrid";
import { EventCardSkeleton } from "@/components/ui/EventCardSkeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";

const EVENT_TYPE_FILTERS = ["All", ...EVENT_TYPES];

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [selectedType, setSelectedType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let ignore = false;

    fetchUpcomingEvents()
      .then((data) => {
        if (!ignore) {
          const futureOnly = data.filter((item) =>
            isFutureEventDate(item.eventDate)
          );
          setEvents(futureOnly);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err?.message || "Unable to load upcoming events.");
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

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesType =
        selectedType === "All" || event.eventType === selectedType;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query);
      return matchesType && matchesSearch;
    });
  }, [events, selectedType, searchQuery]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
          Explore Opportunities
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Upcoming Community Events
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          Every event listed below is scheduled for an upcoming date. Pick an
          initiative and join hands with your neighbors.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-surface-alt p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {EVENT_TYPE_FILTERS.map((type) => {
            const active = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-plum text-soft-white"
                    : "border border-line bg-surface-card text-ink hover:border-terracotta"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title or location..."
            className="w-full rounded-xl border border-line bg-surface-card py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-terracotta focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8">
        {loading ? (
          <EventCardSkeleton count={6} />
        ) : error ? (
          <ErrorState
            title="Could not load upcoming events"
            message={error}
            onRetry={handleRetry}
          />
        ) : filteredEvents.length === 0 ? (
          <EmptyState
            title="No upcoming events match your filter"
            description="Try clearing your search filter or create a new community-service event."
            actionLabel="Create an Event"
            actionHref="/create-event"
          />
        ) : (
          <EventGrid events={filteredEvents} />
        )}
      </div>
    </main>
  );
}