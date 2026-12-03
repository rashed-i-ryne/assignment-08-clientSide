import Link from "next/link";
import { Compass, Home, Sprout } from "lucide-react";

const NotFoundPage = () => {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-plum text-lichen shadow-sm">
        <Sprout className="h-8 w-8" />
      </div>

      <span className="mt-6 rounded-full bg-terracotta/15 px-4 py-1 text-xs font-bold uppercase tracking-wider text-terracotta">
        Error 404 — Trail Not Found
      </span>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
        This page hasn&apos;t taken root yet.
      </h1>

      <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
        The event or page you are looking for may have been moved, removed, or
        the link might be misspelled. Let&apos;s get you back to active
        community initiatives.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95"
        >
          <Home className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <Link
          href="/upcoming-events"
          className="inline-flex items-center gap-2 rounded-xl bg-plum px-6 py-3 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95"
        >
          <Compass className="h-4 w-4 text-lichen" />
          <span>Explore Upcoming Events</span>
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;