"use client";

import { useState } from "react";
import Link from "next/link";
import { LogOut, ShieldCheck, Sprout } from "lucide-react";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/services/apiClient";

export default function HomePage() {
  const { data: session, isPending } = authClient.useSession();
  const [jwtStatus, setJwtStatus] = useState("");

  const handleLogout = async () => {
    await authClient.signOut();
    setJwtStatus("");
    toast.success("You have been logged out.");
  };

  const handleTestJwtApi = async () => {
    try {
      const res = await apiRequest("/events/my-events", { auth: true });
      setJwtStatus(
        `JWT Verified! Express returned ${res.count} owned event(s).`
      );
      toast.success("JWT-protected Express API call succeeded!");
    } catch (err) {
      setJwtStatus(`Failed: ${err.message}`);
      toast.error(err.message);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface-card px-6 py-4 shadow-sm">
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

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {isPending ? (
            <div className="h-10 w-24 animate-pulse rounded-xl bg-surface-alt" />
          ) : session?.user ? (
            <>
              <span className="hidden text-sm font-medium text-ink sm:inline">
                {session.user.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl bg-plum px-4 py-2.5 text-sm font-semibold text-soft-white hover:opacity-90"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink hover:border-terracotta"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-terracotta px-4 py-2 text-sm font-semibold text-soft-white hover:opacity-95"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </header>

      <section className="my-10 rounded-3xl border border-line bg-surface-alt p-8 sm:p-10">
        <span className="inline-block rounded-full bg-lichen/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ink">
          Phase 3 — Authentication &amp; JWT Verification
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {session?.user
            ? `Signed in as ${session.user.name} (${session.user.email})`
            : "Not signed in yet"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Test registration password rules, email/password login, Google OAuth,
          reload-safe private routes, and JWT-protected Express API calls below.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/create-event"
            className="inline-flex items-center rounded-xl bg-plum px-5 py-3 text-sm font-semibold text-soft-white hover:opacity-95"
          >
            Test Protected Route (/create-event)
          </Link>
          <button
            type="button"
            onClick={handleTestJwtApi}
            className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-soft-white hover:opacity-95"
          >
            <ShieldCheck className="h-4 w-4" />
            Test Protected JWT API
          </button>
        </div>

        {jwtStatus && (
          <p className="mt-4 rounded-xl border border-line bg-surface-card px-4 py-3 text-sm font-medium text-ink">
            {jwtStatus}
          </p>
        )}
      </section>

      <footer className="text-center text-xs text-ink-muted">
        GoodRoots Phase 3 Verification — Ready for Phase 4 Public UI
      </footer>
    </main>
  );
}