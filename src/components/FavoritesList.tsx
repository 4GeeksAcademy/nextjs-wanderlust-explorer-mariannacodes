"use client";

import Link from "next/link";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/hooks/useFavorites";
import ExperienceGrid from "@/components/ExperienceGrid";

const FavoritesList = () => {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const savedExperiences = experiences.filter((item) => favoriteIds.includes(item.id));

  if (savedExperiences.length === 0) {
    return (
      <section className="space-y-4 text-center">
        <h1 className="text-3xl font-bold">Mis favoritos</h1>
        <p className="text-gray-600">Aún no tienes favoritos</p>
        <Link className="font-semibold text-brand hover:underline" href="/experiences">
          Explorar experiencias
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Mis favoritos</h1>
        <p className="mt-2 text-gray-500">{savedExperiences.length} experiencias guardadas</p>
      </header>
      <ExperienceGrid
        experiences={savedExperiences}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
    </section>
  );
};

export default FavoritesList;
