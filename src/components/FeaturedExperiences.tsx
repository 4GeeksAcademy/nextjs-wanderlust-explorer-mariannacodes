"use client";

import { experiences } from "@/data/experiences";
import { useFavorites } from "@/hooks/useFavorites";
import ExperienceGrid from "@/components/ExperienceGrid";

const featuredExperiences = [...experiences]
  .sort((first, second) => second.rating - first.rating)
  .slice(0, 3);

const FeaturedExperiences = () => {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <ExperienceGrid
      experiences={featuredExperiences}
      isFavorite={isFavorite}
      onToggleFavorite={toggleFavorite}
    />
  );
};

export default FeaturedExperiences;
