"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, Sprout, X } from "lucide-react";
import { toast } from "sonner";
import {
  authClient,
  clearStoredToken,
  getStoredToken,
  getUserFromStoredJwt,
  subscribeToAuthToken,
} from "@/lib/auth-client";
import { ThemeToggle } from "./ThemeToggle";
import { ProfileDropdown } from "./ProfileDropdown";

const getServerSnapshot = () => null;

export const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const storedToken = useSyncExternalStore(
    subscribeToAuthToken,
    getStoredToken,
    getServerSnapshot
  );

  const jwtUser = useMemo(() => {
    if (!storedToken) return null;
    return getUserFromStoredJwt();
  }, [storedToken]);

  const activeUser = session?.user || jwtUser;

  const handleLogout = async () => {
    clearStoredToken();
    await authClient.signOut().catch(() => {});
    setMobileMenuOpen(false);
    toast.success("Logged out successfully.");
    router.push("/");
    router.refresh();
  };

  const navLinkClass = (href) => {
    const isActive = pathname === href;
    return `text-sm font-semibold transition-colors ${
      isActive ? "text-terracotta" : "text-ink hover:text-terracotta"
    }`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-plum text-lichen shadow-xs">
            <Sprout className="h-5 w-5" />
          </span>
          <div>
            <span className="text-xl font-bold tracking-tight text-ink">
              GoodRoots
            </span>
            <p className="hidden text-[11px] leading-none text-ink-muted sm:block">
              Growing good, together.
            </p>
          </div>
        </Link>

        {/* Desktop Links & Auth Actions */}
        <div className="hidden items-center gap-6 md:flex">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link
            href="/upcoming-events"
            className={navLinkClass("/upcoming-events")}
          >
            Upcoming Events
          </Link>

          <ThemeToggle />

          {isPending && !activeUser ? (
            <div className="h-10 w-24 animate-pulse rounded-xl bg-surface-alt" />
          ) : activeUser ? (
            <div className="flex items-center gap-3">
              <ProfileDropdown user={activeUser} />
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-plum px-4 py-2.5 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-terracotta"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-terracotta"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />
          {activeUser && <ProfileDropdown user={activeUser} />}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-alt text-ink"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-line bg-surface-card px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass("/")}
            >
              Home
            </Link>
            <Link
              href="/upcoming-events"
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass("/upcoming-events")}
            >
              Upcoming Events
            </Link>

            {activeUser ? (
              <>
                <div className="my-1 h-px bg-line" />
                <Link
                  href="/create-event"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass("/create-event")}
                >
                  Create Event
                </Link>
                <Link
                  href="/manage-events"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass("/manage-events")}
                >
                  Manage Events
                </Link>
                <Link
                  href="/joined-events"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass("/joined-events")}
                >
                  Joined Events
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass("/profile")}
                >
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-plum px-4 py-2.5 text-sm font-semibold text-soft-white"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-terracotta px-4 py-2.5 text-sm font-semibold text-soft-white"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};