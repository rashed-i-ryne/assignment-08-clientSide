import { CalendarPlus, Compass, ShieldCheck, Users } from "lucide-react";

const FEATURES = [
  {
    title: "Discover Local Drives",
    description:
      "Browse upcoming cleanup, plantation, donation, and healthcare initiatives happening near your neighborhood.",
    icon: Compass,
  },
  {
    title: "Launch Your Own Event",
    description:
      "Turn an idea into action by publishing clear event details, dates, and locations for local volunteers to join.",
    icon: CalendarPlus,
  },
  {
    title: "One-Click Volunteer RSVP",
    description:
      "Reserve your spot on upcoming community projects and view your personal schedule sorted chronologically.",
    icon: Users,
  },
  {
    title: "Organizer Ownership Control",
    description:
      "Manage the events you create with full control to update schedules or remove canceled activities anytime.",
    icon: ShieldCheck,
  },
];

export const FeaturesSection = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
          How GoodRoots Works
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Built for grassroots action and civic trust
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Everything you need to organize local social service projects and
          coordinate volunteers without friction.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="flex h-full flex-col rounded-2xl border border-line bg-surface-card p-6 shadow-xs"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lichen/35 text-ink">
                <Icon className="h-6 w-6 text-terracotta" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};