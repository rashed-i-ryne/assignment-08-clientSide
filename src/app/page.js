import { Sprout } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex items-center justify-between rounded-2xl border border-line bg-surface-card px-6 py-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-plum text-lichen">
            <Sprout className="h-5 w-5" />
          </span>
          <div>
            <span className="text-lg font-bold tracking-tight text-ink">
              GoodRoots
            </span>
            <p className="text-xs text-ink-muted">Growing good, together.</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <section className="my-12 rounded-3xl border border-line bg-surface-alt p-8 sm:p-12">
        <span className="inline-block rounded-full bg-lichen/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ink">
          Earth &amp; Ember Design System Active
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Community action starts in your neighborhood.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
          Phase 1 JavaScript foundation is live. Toggle between Warm Parchment
          light mode and Deep Aubergine dark mode using the switch in the header.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <span className="inline-flex items-center rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-soft-white">
            Primary Action (#D8795B)
          </span>
          <span className="inline-flex items-center rounded-xl bg-plum px-5 py-3 text-sm font-semibold text-soft-white">
            Midnight Plum (#292638)
          </span>
          <span className="inline-flex items-center rounded-xl bg-lichen px-5 py-3 text-sm font-semibold text-charcoal">
            Soft Lichen (#B7C6A1)
          </span>
        </div>
      </section>

      <footer className="text-center text-xs text-ink-muted">
        GoodRoots JavaScript Foundation Check — Ready for Phase 2
      </footer>
    </main>
  );
}