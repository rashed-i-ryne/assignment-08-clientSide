import { Mail, Sprout } from "lucide-react";

export const NewsletterSection = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl bg-plum px-6 py-12 text-soft-white shadow-md sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-aubergine px-3.5 py-1 text-xs font-semibold text-lichen">
            <Sprout className="h-3.5 w-3.5" />
            Weekly Community Digest
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-soft-white sm:text-4xl">
            Stay in the loop on weekend drives
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-lavender/90 sm:text-base">
            Get a curated roundup of upcoming cleanups, plantation days, and
            urgent donation drives in your area every Thursday morning.
          </p>
        </div>

        <div className="mt-8 w-full max-w-md lg:mt-0">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="relative flex-1">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-gray" />
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email address"
                className="w-full rounded-xl border border-white/15 bg-aubergine py-3 pl-10 pr-4 text-sm text-soft-white placeholder:text-lavender/60 focus:border-lichen focus:outline-none"
              />
            </div>
            <button
              type="button"
              className="rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-lichen"
            >
              Subscribe
            </button>
          </div>
          <p className="mt-2.5 text-xs text-lavender/75">
            No spam—just local community impact updates.
          </p>
        </div>
      </div>
    </section>
  );
};