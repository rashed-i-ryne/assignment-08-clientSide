import Link from "next/link";
import { Sprout } from "lucide-react";

export const EmptyState = ({
  title = "No upcoming events found",
  description = "There are no scheduled community events matching this view right now.",
  actionLabel = "Create an Event",
  actionHref = "/create-event",
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-surface-alt/60 px-6 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-plum text-lichen">
        <Sprout className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-xl font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex items-center rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
};