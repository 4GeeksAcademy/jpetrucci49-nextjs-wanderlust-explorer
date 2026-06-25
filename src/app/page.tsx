import Link from "next/link";

export default function HomePage() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#fff7ed,_transparent_55%),radial-gradient(circle_at_bottom_right,_#ecfeff,_transparent_50%)]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
            Curated travel experiences
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Discover your next adventure around the world
          </h1>
          <p className="mt-6 text-lg leading-8 text-foreground-muted">
            Browse street-food tours, sailing trips, wellness retreats, and
            cultural immersions from a hand-picked collection of 100 global
            experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/experiences"
              className="inline-flex items-center justify-center rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-on-dark transition hover:bg-teal-800"
            >
              Explore experiences
            </Link>
            <Link
              href="/favorites"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-surface px-6 py-3 text-sm font-semibold text-foreground-muted transition hover:bg-surface-muted"
            >
              View favorites
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
