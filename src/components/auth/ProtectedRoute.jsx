"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  authClient,
  getStoredToken,
  getUserFromStoredJwt,
  subscribeToAuthToken,
} from "@/lib/auth-client";

const getServerSnapshot = () => null;

export const ProtectedRoute = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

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

  useEffect(() => {
    if (!isPending && !activeUser) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [isPending, activeUser, pathname, router]);

  if (!activeUser) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-terracotta border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
};