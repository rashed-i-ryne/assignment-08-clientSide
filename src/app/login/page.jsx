"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { signIn, signUp, signOut, useSession } from "@/lib/auth-client";

const emptySubscribe = () => () => {};

const LoginPage = () => {
  const { data: session, isPending } = useSession();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [isRegister, setIsRegister] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    if (isRegister) {
      const { error } = await signUp.email({
        name,
        email,
        password,
      });
      setMessage(error ? error.message : "Account created and saved to MongoDB!");
    } else {
      const { error } = await signIn.email({
        email,
        password,
      });
      setMessage(error ? error.message : "Logged in successfully!");
    }

    setLoading(false);
  };

  if (!mounted || isPending) {
    return <p className="p-10">Loading...</p>;
  }

  return (
    <div className="p-10 max-w-md space-y-6">
      <Link href="/" className="text-sm underline">
        ← Back to Home
      </Link>

      <h1 className="text-2xl font-bold">
        {session ? "Authenticated User" : isRegister ? "Create Account" : "Sign In"}
      </h1>

      {session ? (
        <div className="space-y-4 border p-4 rounded">
          <p>
            <strong>Name:</strong> {session.user.name}
          </p>
          <p>
            <strong>Email:</strong> {session.user.email}
          </p>
          <button
            onClick={() => signOut()}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Sign Out
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border p-2 rounded"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border p-2 rounded"
          />
          <input
            type="password"
            placeholder="Password (min 8 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border p-2 rounded"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-emerald-800 text-white rounded"
          >
            {loading ? "Processing..." : isRegister ? "Register" : "Login"}
          </button>

          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-sm underline block"
          >
            {isRegister
              ? "Already have an account? Sign In"
              : "Need an account? Register"}
          </button>
        </form>
      )}

      {message && <p className="text-sm font-medium text-emerald-700">{message}</p>}
    </div>
  );
};

export default LoginPage;