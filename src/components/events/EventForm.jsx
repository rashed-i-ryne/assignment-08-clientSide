"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  FileText,
  Image as ImageIcon,
  MapPin,
  Tag,
  Type,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import { EVENT_TYPES } from "@/constants/eventTypes";
import { authClient } from "@/lib/auth-client";
import { isFutureEventDate } from "@/utils/date";
import { validateHttpUrl } from "@/utils/validation";
import { SafeImage } from "@/components/ui/SafeImage";

const formatForDateTimeLocal = (dateValue) => {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  const offsetMs = date.getTimezoneOffset() * 60 * 1000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
};

export const EventForm = ({
  mode = "create",
  initialData = null,
  onSubmit,
  onCancel,
  isSubmitting = false,
}) => {
  const { data: session } = authClient.useSession();

  const [title, setTitle] = useState(initialData?.title || "");
  const [eventType, setEventType] = useState(
    initialData?.eventType || EVENT_TYPES[0]
  );
  const [thumbnailUrl, setThumbnailUrl] = useState(
    initialData?.thumbnailUrl || ""
  );
  const [location, setLocation] = useState(initialData?.location || "");
  const [eventDate, setEventDate] = useState(
    formatForDateTimeLocal(initialData?.eventDate)
  );
  const [description, setDescription] = useState(
    initialData?.description || ""
  );
  const [minDateTimeLocal, setMinDateTimeLocal] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    Promise.resolve().then(() => {
      setMinDateTimeLocal(
        formatForDateTimeLocal(new Date(Date.now() + 5 * 60 * 1000))
      );
    });
  }, []);

  const isPreviewableUrl =
    thumbnailUrl.trim().startsWith("http://") ||
    thumbnailUrl.trim().startsWith("https://");

  const validateForm = () => {
    const nextErrors = {};

    if (!title.trim() || title.trim().length < 3) {
      nextErrors.title = "Event title must be at least 3 characters.";
    }

    if (!EVENT_TYPES.includes(eventType)) {
      nextErrors.eventType = "Please select a valid event type.";
    }

    const urlError = validateHttpUrl(thumbnailUrl, "Thumbnail Image URL");
    if (urlError) {
      nextErrors.thumbnailUrl = urlError;
    }

    if (!location.trim() || location.trim().length < 3) {
      nextErrors.location = "Event location must be at least 3 characters.";
    }

    if (!eventDate) {
      nextErrors.eventDate = "Please select an upcoming date and time.";
    } else if (!isFutureEventDate(eventDate)) {
      nextErrors.eventDate =
        "Event date must be in the future. Past dates are not allowed.";
    }

    if (!description.trim() || description.trim().length < 10) {
      nextErrors.description =
        "Description must be at least 10 characters long.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the highlighted fields before submitting.");
      return;
    }

    const isoDate = new Date(eventDate).toISOString();

    await onSubmit({
      title: title.trim(),
      eventType,
      thumbnailUrl: thumbnailUrl.trim(),
      location: location.trim(),
      eventDate: isoDate,
      description: description.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Authenticated Organizer Banner */}
      {session?.user && (
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface-alt/70 px-4 py-3 text-xs text-ink-muted">
          <UserCheck className="h-4 w-4 shrink-0 text-terracotta" />
          <span>
            Publishing as{" "}
            <strong className="text-ink">{session.user.name}</strong> (
            {session.user.email})
          </span>
        </div>
      )}

      {/* Title */}
      <div>
        <label
          htmlFor={`${mode}-event-title`}
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Event Title
        </label>
        <div className="relative">
          <Type className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            id={`${mode}-event-title`}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Dhanmondi Lake Morning Cleanup Drive"
            className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
        </div>
        {errors.title && (
          <p className="mt-1 text-xs font-medium text-terracotta">
            {errors.title}
          </p>
        )}
      </div>

      {/* Event Type & Event Date */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${mode}-event-type`}
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Event Type
          </label>
          <div className="relative">
            <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <select
              id={`${mode}-event-type`}
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
            >
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          {errors.eventType && (
            <p className="mt-1 text-xs font-medium text-terracotta">
              {errors.eventType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${mode}-event-date`}
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Event Date &amp; Time (Future Only)
          </label>
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              id={`${mode}-event-date`}
              type="datetime-local"
              min={minDateTimeLocal || undefined}
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-3 text-sm text-ink focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
            />
          </div>
          {errors.eventDate && (
            <p className="mt-1 text-xs font-medium text-terracotta">
              {errors.eventDate}
            </p>
          )}
        </div>
      </div>

      {/* Location */}
      <div>
        <label
          htmlFor={`${mode}-event-location`}
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Location
        </label>
        <div className="relative">
          <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            id={`${mode}-event-location`}
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Rabindra Sarobar, Dhanmondi, Dhaka"
            className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
        </div>
        {errors.location && (
          <p className="mt-1 text-xs font-medium text-terracotta">
            {errors.location}
          </p>
        )}
      </div>

      {/* Thumbnail Image URL + Live Preview */}
      <div>
        <label
          htmlFor={`${mode}-event-thumbnail`}
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Thumbnail Image URL
        </label>
        <div className="relative">
          <ImageIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            id={`${mode}-event-thumbnail`}
            type="url"
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            placeholder="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09"
            className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
        </div>
        {errors.thumbnailUrl && (
          <p className="mt-1 text-xs font-medium text-terracotta">
            {errors.thumbnailUrl}
          </p>
        )}

        {isPreviewableUrl && (
          <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-surface-alt">
            <div className="relative aspect-[16/9] max-h-48 w-full">
              <SafeImage
                src={thumbnailUrl}
                alt="Thumbnail preview"
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </div>

      {/* Description */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor={`${mode}-event-description`}
            className="block text-sm font-semibold text-ink"
          >
            Description
          </label>
          <span className="text-xs text-ink-muted">
            {description.trim().length} / 2000
          </span>
        </div>
        <div className="relative">
          <FileText className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-ink-muted" />
          <textarea
            id={`${mode}-event-description`}
            rows={4}
            maxLength={2000}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the goal of this initiative, what volunteers should bring, and the meeting point..."
            className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
        </div>
        {errors.description && (
          <p className="mt-1 text-xs font-medium text-terracotta">
            {errors.description}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-xl border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-terracotta disabled:opacity-60"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-terracotta px-6 py-2.5 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-terracotta disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? mode === "edit"
              ? "Saving Changes..."
              : "Publishing Event..."
            : mode === "edit"
              ? "Save Changes"
              : "Create Event"}
        </button>
      </div>
    </form>
  );
};