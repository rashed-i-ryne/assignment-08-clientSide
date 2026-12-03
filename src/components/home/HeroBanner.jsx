import Link from "next/link";
import { ArrowRight, HeartHandshake, PlusCircle, Sparkles } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

export const HeroBanner = () => {
  return (
    <section className="border-b border-line bg-surface-alt">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink">
            <Sparkles className="h-3.5 w-3.5 text-terracotta" />
            Community-Driven Social Development
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-[54px]">
            Growing good, together in every neighborhood.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            GoodRoots connects local volunteers with real civic initiatives—from
            urban tree plantation and lake cleanups to winter blanket drives and
            community kitchens.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/upcoming-events"
              className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-6 py-3.5 text-sm font-semibold text-soft-white shadow-xs transition-opacity hover:opacity-95"
            >
              <span>Explore Upcoming Events</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/create-event"
              className="inline-flex items-center gap-2 rounded-xl bg-plum px-6 py-3.5 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95"
            >
              <PlusCircle className="h-4 w-4 text-lichen" />
              <span>Host an Event</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 sm:max-w-lg">
            <div>
              <p className="text-2xl font-bold text-ink">100%</p>
              <p className="text-xs text-ink-muted">Community Led</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-ink">8+</p>
              <p className="text-xs text-ink-muted">Service Categories</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-ink">Local</p>
              <p className="text-xs text-ink-muted">Verified Drives</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface-card p-3 shadow-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <SafeImage
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80"
                alt="Volunteers organizing food and relief packages together"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-2xl bg-plum px-4 py-3 text-soft-white">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lichen text-plum">
                <HeartHandshake className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">
                  Real Neighbors, Real Impact
                </p>
                <p className="text-xs text-lavender">
                  Join an upcoming drive in one click and track your schedule.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};