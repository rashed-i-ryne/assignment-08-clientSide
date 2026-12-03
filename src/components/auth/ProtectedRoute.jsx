"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export const ProtectedRoute = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session?.user) {
      const target = encodeURIComponent(pathname || "/");
      router.replace(`/login?callbackUrl=${target}`);
    }
  }, [isPending, session, pathname, router]);

  if (isPending) {
    return (
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-10 w-64 animate-pulse rounded-xl bg-surface-alt" />
        <div className="h-64 w-full animate-pulse rounded-3xl bg-surface-alt" />
      </div>
    );
  }

  if (!session?.user) {
    return null;
  }

  return <>{children}</>;
};