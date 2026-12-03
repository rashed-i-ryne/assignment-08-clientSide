"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Image as ImageIcon,
  Mail,
  Save,
  ShieldCheck,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
  fetchUserProfile,
  updateUserProfileData,
} from "@/services/userService";
import { validateHttpUrl } from "@/utils/validation";
import { SafeImage } from "@/components/ui/SafeImage";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80";

const ProfilePage = () => {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    let ignore = false;

    fetchUserProfile()
      .then((profile) => {
        if (!ignore && profile) {
          setName(profile.name || "");
          setImage(profile.image || "");
          setEmail(profile.email || "");
        }
      })
      .catch(() => {
        if (!ignore && session?.user) {
          setName(session.user.name || "");
          setImage(session.user.image || "");
          setEmail(session.user.email || "");
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [session]);

  const validateForm = () => {
    const nextErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Display name must be at least 2 characters.";
    }

    if (image.trim()) {
      const urlError = validateHttpUrl(image, "Profile Photo URL");
      if (urlError) {
        nextErrors.image = urlError;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setIsSaving(true);
    try {
      const updated = await updateUserProfileData({
        name: name.trim(),
        image: image.trim(),
      });

      await authClient.updateUser({
        name: updated.name,
        image: updated.image,
      });

      toast.success("Profile updated successfully!");
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Failed to update profile.");
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-96 w-full animate-pulse rounded-3xl bg-surface-alt" />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-line bg-surface-card p-6 shadow-sm sm:p-10">
        <div className="flex flex-col items-center gap-5 border-b border-line pb-8 text-center sm:flex-row sm:text-left">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-terracotta bg-plum">
            <SafeImage
              src={image}
              fallbackSrc={DEFAULT_AVATAR}
              alt={name || "User profile photo"}
              fill
              sizes="96px"
              className="object-cover"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lichen/30 px-3 py-1 text-xs font-semibold text-ink">
              <ShieldCheck className="h-3.5 w-3.5 text-terracotta" />
              Verified Community Member
            </span>
            <h1 className="mt-2 text-2xl font-bold text-ink">
              {name || "GoodRoots Member"}
            </h1>
            <p className="mt-0.5 text-sm text-ink-muted">
              {email || session?.user?.email}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="profile-email"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Email Address (Read-Only)
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="profile-email"
                type="email"
                value={email || session?.user?.email || ""}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-line bg-surface-alt py-2.5 pl-10 pr-4 text-sm text-ink-muted"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="profile-name"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Display Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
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
              htmlFor="profile-photo"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Profile Photo URL
            </label>
            <div className="relative">
              <ImageIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="profile-photo"
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
              />
            </div>
            {errors.image && (
              <p className="mt-1 text-xs font-medium text-terracotta">
                {errors.image}
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-terracotta disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>{isSaving ? "Saving Profile..." : "Save Profile Changes"}</span>
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default ProfilePage;