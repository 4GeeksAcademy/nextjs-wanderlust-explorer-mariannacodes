"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import { getExperienceById } from "@/lib/experiences";
import { useFavorites } from "@/hooks/useFavorites";
import ExperienceInfo from "@/components/ExperienceInfo";
import BookingAside from "@/components/BookingAside";
import SimilarExperiences from "@/components/SimilarExperiences";

const ExperienceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const experience = getExperienceById(id);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    document.title = experience
      ? `${experience.title} | Wanderlust Explorer`
      : "Experiencia no encontrada | Wanderlust Explorer";
  }, [experience]);

  if (!experience) {
    return (
      <section className="space-y-4 text-center">
        <h1 className="text-2xl font-bold">Experiencia no encontrada</h1>
        <Link className="text-brand hover:underline" href="/experiences">
          Volver al explorador
        </Link>
      </section>
    );
  }

  const similarExperiences = experiences.filter(
    (item) => item.category === experience.category && item.id !== experience.id,
  );

  return (
    <>
      <Link className="mb-6 inline-block text-brand hover:underline" href="/experiences">
        ← Volver
      </Link>
      <div className="lg:grid lg:grid-cols-[2fr_1fr] lg:gap-8">
        <ExperienceInfo experience={experience} />
        <BookingAside
          experience={experience}
          isFavorite={isFavorite(experience.id)}
          onToggleFavorite={() => toggleFavorite(experience.id)}
        />
      </div>
      <SimilarExperiences
        experiences={similarExperiences}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
    </>
  );
};

export default ExperienceDetail;
