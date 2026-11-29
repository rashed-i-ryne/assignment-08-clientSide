"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";

const Home = () => {
  const { data: session, isPending } = useSession();

  return (
    <div className="p-10 space-y-6">
      <h1 className="text-2xl font-bold">Home</h1>

      <p>
        {isPending
          ? "Checking auth..."
          : session
          ? `Logged in as ${session.user.email}`
          : "Not logged in"}
      </p>

      <nav className="flex gap-4 underline">
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/login">Login</Link>
      </nav>
    </div>
  );
};

export default Home;