import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/data/experiences";
import { FavoriteButton } from "@/components/FavoriteButton";

interface ExperienceCardProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}: ExperienceCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-stone-200 bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/experiences/${experience.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
          <div className="absolute right-3 top-3">
            <FavoriteButton
              isFavorite={isFavorite}
              onToggle={() => onToggleFavorite(experience.id)}
            />
          </div>
          <span className="absolute bottom-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium text-foreground-muted">
            {experience.category}
          </span>
        </div>

        <div className="space-y-2 p-4">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-base font-semibold leading-snug text-foreground">
              {experience.title}
            </h2>
            <span className="shrink-0 text-sm font-medium text-amber-600">
              ★ {experience.rating.toFixed(1)}
            </span>
          </div>

          <p className="text-sm text-foreground-subtle">{experience.destination}</p>

          <p className="line-clamp-2 text-sm leading-relaxed text-foreground-muted">
            {experience.description}
          </p>

          <p className="pt-1 text-sm font-semibold text-foreground">
            From ${experience.price}
            <span className="font-normal text-foreground-subtle"> / person</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
