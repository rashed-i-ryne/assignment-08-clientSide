"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Lock,
  Mail,
  Sprout,
  User,
} from "lucide-react";
import { toast } from "sonner";
import {
  authClient,
  getStoredToken,
  setStoredToken,
} from "@/lib/auth-client";
import {
  getPasswordChecks,
  validateEmail,
  validateHttpUrl,
  validatePassword,
} from "@/utils/validation";
import { SocialAuthButton } from "./SocialAuthButton";

export const RegisterForm = () => {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordChecks = getPasswordChecks(password);

  const validateForm = () => {
    const nextErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Full name must be at least 2 characters.";
    }

    const emailError = validateEmail(email);
    if (emailError) nextErrors.email = emailError;

    const urlError = validateHttpUrl(photoURL, "Photo URL");
    if (urlError) nextErrors.photoURL = urlError;

    const passwordError = validatePassword(password);
    if (passwordError) nextErrors.password = passwordError;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error(
        errors.password || "Please complete all fields according to the rules."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        image: photoURL.trim(),
      });

      if (error) {
        toast.error(error.message || "Registration failed.");
        setIsSubmitting(false);
        return;
      }

      if (!getStoredToken()) {
        const { data: tokenData } = await authClient.token().catch(() => ({}));
        if (tokenData?.token) {
          setStoredToken(tokenData.token);
        }
      }

      toast.success("Account created! Welcome to GoodRoots.");
      router.push("/");
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Unable to register right now.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl border border-line bg-surface-card p-6 shadow-sm sm:p-8">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-plum text-lichen">
          <Sprout className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-ink">
          Join GoodRoots
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Create your account to organize and volunteer locally.
        </p>
      </div>

      <SocialAuthButton callbackUrl="/" />

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-line" />
        <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
          or register with email
        </span>
        <div className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="register-name"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Full Name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Rashedul Islam"
              className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
            />
          </div>
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-terracotta">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-terracotta">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-photo"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Photo URL
          </label>
          <div className="relative">
            <ImageIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              id="register-photo"
              type="url"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="https://images.unsplash.com/photo-..."
              className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
            />
          </div>
          {errors.photoURL && (
            <p className="mt-1 text-xs font-medium text-terracotta">
              {errors.photoURL}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
              className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs font-medium text-terracotta">
              {errors.password}
            </p>
          )}

          <ul className="mt-2.5 space-y-1 rounded-xl bg-surface-alt p-3 text-xs">
            <li className="flex items-center gap-2 text-ink-muted">
              {passwordChecks.hasUppercase ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Circle className="h-3.5 w-3.5" />
              )}
              <span>At least one uppercase letter (A–Z)</span>
            </li>
            <li className="flex items-center gap-2 text-ink-muted">
              {passwordChecks.hasLowercase ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Circle className="h-3.5 w-3.5" />
              )}
              <span>At least one lowercase letter (a–z)</span>
            </li>
            <li className="flex items-center gap-2 text-ink-muted">
              {passwordChecks.hasMinLength ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Circle className="h-3.5 w-3.5" />
              )}
              <span>At least 6 characters long</span>
            </li>
          </ul>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-terracotta focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-terracotta hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
};