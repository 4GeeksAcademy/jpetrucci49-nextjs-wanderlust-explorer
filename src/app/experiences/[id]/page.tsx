import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExperienceDetailFavorite } from "@/components/ExperienceDetailFavorite";
import { ExperienceDetailTitle } from "@/components/ExperienceDetailTitle";
import { getExperienceById } from "@/lib/experiences";

interface ExperienceDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ExperienceDetailPage({
  params,
}: ExperienceDetailPageProps) {
  const { id } = await params;
  const experience = getExperienceById(id);

  if (!experience) {
    notFound();
  }

  return (
    <>
      <ExperienceDetailTitle title={experience.title} />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/experiences"
          className="mb-6 inline-flex text-sm font-medium text-teal-700 hover:text-teal-800"
        >
          ← Back to explorer
        </Link>

        <article className="overflow-hidden rounded-3xl border border-stone-200 bg-surface shadow-sm">
        <div className="relative aspect-[16/9] bg-surface-muted">
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
          <div className="absolute right-4 top-4">
            <ExperienceDetailFavorite experienceId={experience.id} />
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-700">
                {experience.category}
              </span>
              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {experience.title}
              </h1>
              <p className="text-foreground-subtle">{experience.destination}</p>
            </div>

            <div className="rounded-2xl bg-surface-muted px-4 py-3 text-right">
              <p className="text-sm text-foreground-subtle">From</p>
              <p className="text-2xl font-semibold text-foreground">
                ${experience.price}
              </p>
              <p className="text-sm text-amber-600">
                ★ {experience.rating.toFixed(1)} rating
              </p>
            </div>
          </div>

          <p className="text-lg leading-8 text-foreground-muted">
            {experience.description}
          </p>
        </div>
        </article>
      </div>
    </>
  );
}
