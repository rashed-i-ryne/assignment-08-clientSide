"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  ChevronDown,
  FolderKanban,
  PlusCircle,
  UserCircle,
} from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80";

const DROPDOWN_LINKS = [
  {
    href: "/create-event",
    label: "Create Event",
    icon: PlusCircle,
  },
  {
    href: "/manage-events",
    label: "Manage Events",
    icon: FolderKanban,
  },
  {
    href: "/joined-events",
    label: "Joined Events",
    icon: CalendarCheck,
  },
  {
    href: "/profile",
    label: "Profile",
    icon: UserCircle,
  },
];

export const ProfileDropdown = ({ user }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const displayName = user?.name || "Community Member";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Account menu for ${displayName}`}
        className="group relative flex items-center gap-1.5 rounded-full border border-line bg-surface-alt p-1 pr-2.5 transition-colors hover:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta"
      >
        <div className="relative h-9 w-9 overflow-hidden rounded-full bg-plum">
          <SafeImage
            src={user?.image}
            fallbackSrc={DEFAULT_AVATAR}
            alt={displayName}
            fill
            sizes="36px"
            className="object-cover"
          />
        </div>
        <ChevronDown
          className={`h-4 w-4 text-ink-muted transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />

        {/* Display user's name on hovering over the profile picture */}
        <span
          role="tooltip"
          className="pointer-events-none absolute -bottom-10 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-lg bg-plum px-2.5 py-1 text-xs font-medium text-soft-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100"
        >
          {displayName}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2.5 w-56 overflow-hidden rounded-2xl border border-line bg-surface-card p-1.5 shadow-lg"
        >
          <div className="border-b border-line px-3 py-2.5">
            <p className="truncate text-sm font-semibold text-ink">
              {displayName}
            </p>
            <p className="truncate text-xs text-ink-muted">{user?.email}</p>
          </div>

          <div className="py-1">
            {DROPDOWN_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-alt hover:text-terracotta"
                >
                  <Icon className="h-4 w-4 text-terracotta" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};