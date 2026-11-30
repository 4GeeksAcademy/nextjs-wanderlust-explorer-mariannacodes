"use client";

import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/types/experience";

interface ExperienceCardProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

const ExperienceCard = ({
  experience,
  isFavorite,
  onToggleFavorite,
}: ExperienceCardProps) => (
  <article className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
    <Link href={`/experiences/${experience.id}`}>
      <div className="relative aspect-[4/3]">
        <Image
          alt={experience.title}
          className="rounded-2xl object-cover"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          src={experience.imageUrl}
        />
      </div>
      <div className="space-y-3 p-4">
        <span className="inline-block rounded-full bg-brand-light px-2 py-0.5 text-xs text-brand">
          {experience.category}
        </span>
        <h2 className="line-clamp-2 font-semibold">{experience.title}</h2>
        <p className="text-sm text-gray-500">📍 {experience.destination}</p>
        <div className="flex items-center justify-between">
          <span>★ {experience.rating.toFixed(1)}</span>
          <span className="font-semibold">Desde {experience.price} €</span>
        </div>
      </div>
    </Link>
    <button
      aria-label={isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}
      aria-pressed={isFavorite}
      className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow"
      onClick={() => onToggleFavorite(experience.id)}
      type="button"
    >
      {isFavorite ? "❤️" : "🤍"}
    </button>
  </article>
);

export default ExperienceCard;
