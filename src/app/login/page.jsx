"use client";
import { useSession } from "@/lib/auth-client";

export default function LoginPage() {
  const { data: session, isPending } = useSession();

  if (isPending) return <p className="p-10">Loading...</p>;

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Auth Status</h1>
      <p className="mt-2">
        {session ? `Logged in as ${session.user.email}` : "Not logged in"}
      </p>
    </div>
  );
}