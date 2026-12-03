"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import { toast } from "sonner";
import { deleteEventById } from "@/services/eventService";

export const DeleteConfirmModal = ({ event, onClose, onDeleted }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isDeleting) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, isDeleting]);

  if (!event) return null;

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteEventById(event._id);
      toast.success("Event deleted permanently.");
      onDeleted(event._id);
      onClose();
    } catch (err) {
      toast.error(err?.message || "Failed to delete event.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-event-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={() => {
        if (!isDeleting) onClose();
      }}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-line bg-surface-card p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-terracotta/15 text-terracotta">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            aria-label="Close confirmation modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-alt text-ink hover:border-terracotta"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="delete-event-modal-title"
          className="mt-4 text-xl font-bold text-ink"
        >
          Delete this event?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          You are about to permanently delete{" "}
          <strong className="text-ink">{event.title}</strong>. This action
          cannot be undone and will also remove volunteer sign-ups for this
          event.
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:border-terracotta disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmDelete}
            disabled={isDeleting}
            className="rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting ? "Deleting..." : "Yes, Delete Event"}
          </button>
        </div>
      </div>
    </div>
  );
};