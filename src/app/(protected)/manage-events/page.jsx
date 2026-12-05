"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  ExternalLink,
  MapPin,
  Pencil,
  PlusCircle,
  Trash2,
} from "lucide-react";
import { fetchMyEvents } from "@/services/eventService";
import { formatEventDateTime, isFutureEventDate } from "@/utils/date";
import { SafeImage } from "@/components/ui/SafeImage";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { EditEventModal } from "@/components/events/EditEventModal";
import { DeleteConfirmModal } from "@/components/events/DeleteConfirmModal";

export default function ManageEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [editingEvent, setEditingEvent] = useState(null);
  const [deletingEvent, setDeletingEvent] = useState(null);

  useEffect(() => {
    let ignore = false;

    fetchMyEvents()
      .then((data) => {
        if (!ignore) {
          setEvents(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err?.message || "Failed to load your created events.");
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

  const handleEventUpdated = (updatedEvent) => {
    const targetId = updatedEvent?._id || updatedEvent?.id;
    if (!targetId) return;

    setEvents((prev) =>
      prev.map((item) =>
        (item._id || item.id) === targetId
          ? { ...item, ...updatedEvent }
          : item
      )
    );
  };

  const handleEventDeleted = (deletedId) => {
    setEvents((prev) =>
      prev.filter((item) => (item._id || item.id) !== deletedId)
    );
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
            Organizer Dashboard
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Manage My Events
          </h1>
          <p className="mt-2 text-base text-ink-muted">
            View, update, or remove the community events you have organized.
          </p>
        </div>

        <Link
          href="/create-event"
          className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Create New Event</span>
        </Link>
      </div>

      <div className="mt-10">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-32 w-full animate-pulse rounded-2xl bg-surface-alt"
              />
            ))}
          </div>
        ) : error ? (
          <ErrorState
            title="Could not load your events"
            message={error}
            onRetry={handleRetry}
          />
        ) : events.length === 0 ? (
          <EmptyState
            title="You haven't created any events yet"
            description="Publish your first community-service event to start rallying local volunteers."
            actionLabel="Create Your First Event"
            actionHref="/create-event"
          />
        ) : (
          <div className="space-y-4">
            {events.map((event) => {
              const upcoming = isFutureEventDate(event.eventDate);
              return (
                <article
                  key={event._id}
                  className="flex flex-col justify-between gap-5 rounded-2xl border border-line bg-surface-card p-4 shadow-xs sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-surface-alt sm:w-44">
                      <SafeImage
                        src={event.thumbnailUrl}
                        alt={event.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 176px"
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-plum px-3 py-0.5 text-xs font-semibold text-soft-white">
                          {event.eventType === "Blood Drive"
                            ? "Blood Donation"
                            : event.eventType}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            upcoming
                              ? "bg-lichen/35 text-ink"
                              : "bg-surface-alt text-ink-muted"
                          }`}
                        >
                          {upcoming ? "Upcoming" : "Past"}
                        </span>
                      </div>

                      <h2 className="mt-2 text-lg font-bold text-ink">
                        {event.title}
                      </h2>

                      <div className="mt-2 space-y-1 text-xs text-ink-muted sm:text-sm">
                        <p className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-terracotta" />
                          <span>{formatEventDateTime(event.eventDate)}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-terracotta" />
                          <span>{event.location}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Owner Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
                    <Link
                      href={`/events/${event._id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>View</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => setEditingEvent(event)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-plum px-3.5 py-2 text-xs font-semibold text-soft-white transition-opacity hover:opacity-95"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Update</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeletingEvent(event)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-terracotta px-3.5 py-2 text-xs font-semibold text-soft-white transition-opacity hover:opacity-95"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {editingEvent && (
        <EditEventModal
          event={editingEvent}
          onClose={() => setEditingEvent(null)}
          onUpdated={handleEventUpdated}
        />
      )}

      {deletingEvent && (
        <DeleteConfirmModal
          event={deletingEvent}
          onClose={() => setDeletingEvent(null)}
          onDeleted={handleEventDeleted}
        />
      )}
    </main>
  );
}