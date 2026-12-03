import Link from "next/link";
import { Mail, MapPin, Phone, Sprout } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-line bg-plum text-soft-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lichen text-plum">
                <Sprout className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold tracking-tight text-soft-white">
                GoodRoots
              </span>
            </Link>
            <p className="mt-3 text-sm font-medium text-lichen">
              Growing good, together.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-lavender/85">
              Connecting neighbors, volunteers, and local organizers to build
              cleaner streets, greener parks, and stronger communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-lichen">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-lavender/90">
              <li>
                <Link href="/" className="hover:text-terracotta">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/upcoming-events" className="hover:text-terracotta">
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link href="/create-event" className="hover:text-terracotta">
                  Organize an Event
                </Link>
              </li>
              <li>
                <Link href="/joined-events" className="hover:text-terracotta">
                  My Joined Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Focus Areas */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-lichen">
              Initiatives
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-lavender/90">
              <li>Neighborhood Cleanup Drives</li>
              <li>Urban Tree Plantation</li>
              <li>Winter Clothes &amp; Food Distribution</li>
              <li>Community Blood &amp; Health Camps</li>
            </ul>
          </div>

          {/* Contact & Social (with updated X logo) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-lichen">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-lavender/90">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-terracotta" />
                <span>Dhanmondi, Dhaka 1209, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-terracotta" />
                <span>hello@goodroots.community</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-terracotta" />
                <span>+880 1700-000000</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              {/* Updated X Logo */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GoodRoots on X"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-aubergine text-soft-white transition-colors hover:bg-terracotta"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GoodRoots on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-aubergine text-soft-white transition-colors hover:bg-terracotta"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GoodRoots on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-aubergine text-soft-white transition-colors hover:bg-terracotta"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-lavender/75">
          © 2026 GoodRoots. All rights reserved. Built for local community
          impact.
        </div>
      </div>
    </footer>
  );
};