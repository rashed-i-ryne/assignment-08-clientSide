"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { updateEventById } from "@/services/eventService";
import { EventForm } from "./EventForm";

export const EditEventModal = ({ event, onClose, onUpdated }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isSubmitting) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, isSubmitting]);

  const normalizedEvent = useMemo(() => {
    if (!event) return null;
    return {
      ...event,
      eventType:
        event.eventType === "Blood Drive" ? "Blood Donation" : event.eventType,
    };
  }, [event]);

  if (!normalizedEvent) return null;

  const handleUpdate = async (formData) => {
    const eventId = normalizedEvent._id || normalizedEvent.id;
    if (!eventId) {
      toast.error("Event ID is missing.");
      return;
    }

    const sanitizedPayload = {
      ...formData,
      eventType:
        formData.eventType === "Blood Drive"
          ? "Blood Donation"
          : formData.eventType,
    };

    setIsSubmitting(true);
    try {
      const updated = await updateEventById(eventId, sanitizedPayload);
      const mergedEvent = {
        ...normalizedEvent,
        ...sanitizedPayload,
        ...(updated && typeof updated === "object" ? updated : {}),
        _id: eventId,
      };

      toast.success("Event updated successfully!");
      onUpdated?.(mergedEvent);
      onClose();
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to update event."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-event-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={() => {
        if (!isSubmitting) onClose();
      }}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-surface-card p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Organizer Controls
            </span>
            <h2
              id="edit-event-modal-title"
              className="text-xl font-bold text-ink"
            >
              Update Event Details
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close update modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-alt text-ink hover:border-terracotta"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <EventForm
          mode="edit"
          initialData={normalizedEvent}
          onSubmit={handleUpdate}
          onCancel={onClose}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
};