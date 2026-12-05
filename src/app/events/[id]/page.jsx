"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Tag,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import {
  authClient,
  getStoredToken,
  getUserFromStoredJwt,
} from "@/lib/auth-client";
import { fetchEventById } from "@/services/eventService";
import {
  fetchJoinStatus,
  joinEventById,
  leaveEvent,
} from "@/services/joinService";
import { formatEventDateTime, isFutureEventDate } from "@/utils/date";
import { SafeImage } from "@/components/ui/SafeImage";
import { ErrorState } from "@/components/ui/ErrorState";

const subscribeToStorage = (callback) => {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
};

const getStoredTokenSnapshot = () => getStoredToken();
const getServerTokenSnapshot = () => null;

const EventDetailsPage = () => {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const storedToken = useSyncExternalStore(
    subscribeToStorage,
    getStoredTokenSnapshot,
    getServerTokenSnapshot
  );

  const jwtUser = useMemo(() => {
    if (!storedToken) return null;
    return getUserFromStoredJwt();
  }, [storedToken]);

  const activeUser = session?.user || jwtUser;

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [joinedEventId, setJoinedEventId] = useState(null);
  const [isSubmittingJoin, setIsSubmittingJoin] = useState(false);

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    fetchEventById(id)
      .then((data) => {
        if (!ignore) {
          setEvent(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err?.message || "Event could not be found.");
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
  }, [id, retryCount]);

  useEffect(() => {
    if (!activeUser || !id) return;
    let ignore = false;

    fetchJoinStatus(id)
      .then((joined) => {
        if (!ignore) {
          setJoinedEventId(joined ? id : null);
        }
      })
      .catch(() => {});

    return () => {
      ignore = true;
    };
  }, [activeUser, id]);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setRetryCount((prev) => prev + 1);
  };

  const hasJoined = Boolean(activeUser) && joinedEventId === id;

  const handleToggleJoin = async () => {
    if (isSubmittingJoin) return;

    if (!activeUser) {
      toast.info("Please log in to join this community event.");
      const redirectPath = encodeURIComponent(`/events/${id}`);
      router.push(`/login?callbackUrl=${redirectPath}`);
      return;
    }

    setIsSubmittingJoin(true);
    try {
      if (hasJoined) {
        await leaveEvent(id);
        setJoinedEventId(null);
        toast.success("You have left this event.");
      } else {
        await joinEventById(id);
        setJoinedEventId(id);
        toast.success("You have joined this event!");
      }
    } catch (err) {
      const fallbackMsg = hasJoined
        ? "Unable to leave event."
        : "Unable to join event.";
      toast.error(err?.message || fallbackMsg);
    } finally {
      setIsSubmittingJoin(false);
    }
  };

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-6 w-36 animate-pulse rounded-lg bg-surface-alt" />
        <div className="aspect-[16/9] w-full animate-pulse rounded-3xl bg-surface-alt" />
        <div className="h-10 w-2/3 animate-pulse rounded-xl bg-surface-alt" />
        <div className="h-32 w-full animate-pulse rounded-2xl bg-surface-alt" />
      </main>
    );
  }

  if (error || !event) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <ErrorState
          title="Event Not Available"
          message={error || "This event does not exist or may have been removed."}
          onRetry={handleRetry}
        />
      </main>
    );
  }

  const upcoming = isFutureEventDate(event.eventDate);

  const statusBadgeClass = upcoming
    ? "bg-lichen/35 text-ink"
    : "bg-surface-alt text-ink-muted";

  const joinBtnText = !upcoming
    ? "Event Completed"
    : isSubmittingJoin
      ? "Joining Event..."
      : "Join Event";

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/upcoming-events"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted transition-colors hover:text-terracotta"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Upcoming Events</span>
      </Link>

      <article className="mt-6 overflow-hidden rounded-3xl border border-line bg-surface-card shadow-sm">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-alt">
          <SafeImage
            src={event.thumbnailUrl}
            alt={event.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-plum px-3.5 py-1 text-xs font-semibold text-soft-white">
              <Tag className="h-3.5 w-3.5 text-lichen" />
              {event.eventType}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${statusBadgeClass}`}
            >
              <Clock className="h-3.5 w-3.5" />
              {upcoming ? "Upcoming Event" : "Past Event"}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-4xl">
            {event.title}
          </h1>

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-line bg-surface-alt/70 p-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Date &amp; Time
                </p>
                <p className="mt-0.5 text-sm font-medium text-ink">
                  {formatEventDateTime(event.eventDate)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-medium text-ink">
                  {event.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:col-span-2">
              <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Organized By
                </p>
                <p className="mt-0.5 text-sm font-medium text-ink">
                  {event.creatorName || "Community Organizer"} (
                  {event.creatorEmail})
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-bold text-ink">About This Initiative</h2>
            <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-ink-muted">
              {event.description}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="text-sm text-ink-muted">
              {hasJoined
                ? "You are registered as a volunteer. Click Already Joined to cancel."
                : "Want to participate? Join to add this event to your schedule."}
            </p>

            {hasJoined ? (
              <button
                type="button"
                onClick={handleToggleJoin}
                disabled={isSubmittingJoin}
                title="Click to leave this event"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-lichen px-6 py-3 text-sm font-bold text-charcoal transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-terracotta disabled:cursor-not-allowed disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isSubmittingJoin ? "Leaving Event..." : "Already Joined"}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleToggleJoin}
                disabled={isSubmittingJoin || !upcoming}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-terracotta px-7 py-3 text-sm font-semibold text-soft-white transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-terracotta disabled:cursor-not-allowed disabled:opacity-60"
              >
                {joinBtnText}
              </button>
            )}
          </div>
        </div>
      </article>
    </main>
  );
};

export default EventDetailsPage;