"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { EVENT_TYPES } from "@/constants/eventTypes";

const FILTER_TABS = ["All", ...EVENT_TYPES];

export const EventTypeBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedType = searchParams.get("type") || "All";

  const handleSelectType = (type) => {
    const params = new URLSearchParams(searchParams.toString());

    if (type === "All") {
      params.delete("type");
    } else {
      params.set("type", type);
    }

    const queryString = params.toString();
    router.replace(queryString ? `/?${queryString}` : "/", { scroll: false });

    const section = document.getElementById("recent-events");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Filter events by category"
      className="sticky top-[69px] z-30 border-b border-line bg-surface-alt/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
        {FILTER_TABS.map((type) => {
          const isActive =
            selectedType.toLowerCase().trim() === type.toLowerCase().trim();

          return (
            <button
              key={type}
              type="button"
              onClick={() => handleSelectType(type)}
              className={`shrink-0 cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                isActive
                  ? "bg-terracotta text-soft-white shadow-xs"
                  : "text-ink hover:bg-surface-card hover:text-terracotta"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>
    </nav>
  );
};