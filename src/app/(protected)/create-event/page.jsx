"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function CreateEventPlaceholderPage() {
  const { data: session } = authClient.useSession();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <div className="rounded-3xl border border-line bg-surface-card p-8 shadow-sm">
        <span className="rounded-full bg-lichen/30 px-3 py-1 text-xs font-semibold text-ink">
          Protected Route Verified
        </span>
        <h1 className="mt-4 text-2xl font-bold text-ink">
          Create Event (Auth Guard Active)
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Signed in as <strong className="text-ink">{session?.user?.email}</strong>.
          Try refreshing this page (`F5`) — you will remain signed in without
          being redirected to Login.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-plum px-5 py-2.5 text-sm font-semibold text-soft-white"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}