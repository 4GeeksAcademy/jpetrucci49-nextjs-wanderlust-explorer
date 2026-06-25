"use client";

import Link from "next/link";
import { useFavorites } from "@/context/FavoritesContext";

const mockUser = {
  name: "Jordan Rivera",
  email: "jordan.rivera@example.com",
  location: "Barcelona, Spain",
  memberSince: "2024",
  bio: "Weekend explorer, street-food enthusiast, and always planning the next coastal escape.",
};

export default function ProfilePage() {
  const { favorites } = useFavorites();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-stone-200 bg-surface shadow-sm">
        <div className="bg-gradient-to-r from-teal-700 to-cyan-700 px-6 py-10 text-on-dark sm:px-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-2xl font-semibold text-on-dark">
            {mockUser.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </div>
          <h1 className="mt-4 text-3xl font-semibold text-on-dark">{mockUser.name}</h1>
          <p className="mt-1 text-on-dark-muted">{mockUser.email}</p>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-surface-muted p-4">
              <p className="text-sm text-foreground-subtle">Location</p>
              <p className="mt-1 font-medium text-foreground">
                {mockUser.location}
              </p>
            </div>
            <div className="rounded-2xl bg-surface-muted p-4">
              <p className="text-sm text-foreground-subtle">Member since</p>
              <p className="mt-1 font-medium text-foreground">
                {mockUser.memberSince}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">About</h2>
            <p className="mt-2 leading-7 text-foreground-muted">{mockUser.bio}</p>
          </div>

          <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5">
            <p className="text-sm font-medium uppercase tracking-wide text-teal-700">
              Saved favorites
            </p>
            <p className="mt-2 text-3xl font-semibold text-foreground">
              {favorites.length}
            </p>
            <p className="mt-2 text-sm text-foreground-muted">
              {favorites.length === 0
                ? "No experiences saved yet."
                : `${favorites.length} experience${favorites.length === 1 ? "" : "s"} in your collection.`}
            </p>
            <Link
              href="/favorites"
              className="mt-4 inline-flex text-sm font-semibold text-teal-700 hover:text-teal-800"
            >
              View favorites →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
