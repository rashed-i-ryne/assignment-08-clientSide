"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sprout } from "lucide-react";
import { toast } from "sonner";
import { createNewEvent } from "@/services/eventService";
import { EventForm } from "@/components/events/EventForm";

export default function CreateEventPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateEvent = async (formData) => {
    setIsSubmitting(true);
    try {
      await createNewEvent(formData);
      toast.success("Your community event is now live!");
      router.push("/upcoming-events");
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Unable to create event.");
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/upcoming-events"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted transition-colors hover:text-terracotta"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Upcoming Events</span>
      </Link>

      <div className="mt-6 rounded-3xl border border-line bg-surface-card p-6 shadow-sm sm:p-10">
        <div className="mb-8 flex items-start gap-4 border-b border-line pb-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-plum text-lichen">
            <Sprout className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Organize Local Impact
            </span>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Create a Community Event
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted">
              Publish an upcoming cleanup, plantation, donation, or service
              drive so local neighbors can volunteer.
            </p>
          </div>
        </div>

        <EventForm
          mode="create"
          onSubmit={handleCreateEvent}
          isSubmitting={isSubmitting}
        />
      </div>
    </main>
  );
}