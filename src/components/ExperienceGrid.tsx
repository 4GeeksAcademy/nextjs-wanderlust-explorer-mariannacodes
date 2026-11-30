import type { Experience } from "@/types/experience";
import ExperienceCard from "@/components/ExperienceCard";

interface ExperienceGridProps {
  experiences: Experience[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  emptyMessage?: string;
}

const ExperienceGrid = ({
  experiences,
  isFavorite,
  onToggleFavorite,
  emptyMessage = "No se encontraron resultados",
}: ExperienceGridProps) => {
  if (experiences.length === 0) {
    return <p className="py-12 text-center text-gray-500">{emptyMessage}</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {experiences.map((experience) => (
        <ExperienceCard
          experience={experience}
          isFavorite={isFavorite(experience.id)}
          key={experience.id}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default ExperienceGrid;
