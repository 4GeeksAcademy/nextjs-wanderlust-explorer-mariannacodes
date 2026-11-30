"use client";

import { experiences } from "@/data/experiences";
import { useFavorites } from "@/hooks/useFavorites";
import ExperienceGrid from "@/components/ExperienceGrid";

const ExperiencesExplorer = () => {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Explora experiencias</h1>
        <p className="mt-2 text-gray-500">{experiences.length} experiencias</p>
      </header>
      <ExperienceGrid
        experiences={experiences}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
    </section>
  );
};

export default ExperiencesExplorer;
