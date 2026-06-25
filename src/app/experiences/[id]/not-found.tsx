import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-3xl font-semibold text-foreground">
        Experience not found
      </h1>
      <p className="mt-3 text-foreground-muted">
        The experience you are looking for does not exist or may have been
        removed.
      </p>
      <Link
        href="/experiences"
        className="mt-6 inline-flex rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-on-dark transition hover:bg-teal-800"
      >
        Back to explorer
      </Link>
    </div>
  );
}
