import type { Experience } from "@/types/experience";
import ExperienceGrid from "@/components/ExperienceGrid";

interface SimilarExperiencesProps {
  experiences: Experience[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

const SimilarExperiences = ({
  experiences,
  isFavorite,
  onToggleFavorite,
}: SimilarExperiencesProps) => (
  <section className="mt-12 space-y-5">
    <h2 className="text-2xl font-bold">Experiencias similares</h2>
    <ExperienceGrid
      experiences={experiences.slice(0, 3)}
      isFavorite={isFavorite}
      onToggleFavorite={onToggleFavorite}
    />
  </section>
);

export default SimilarExperiences;
