import type { Experience } from "@/types/experience";

export interface ExperienceFilters {
  search: string;
  category: string;
  destination: string;
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const filterExperiences = (
  experiences: Experience[],
  filters: ExperienceFilters,
): Experience[] => {
  const { search, category, destination } = filters;
  const titlePattern = search.trim()
    ? new RegExp(escapeRegExp(search.trim()), "i")
    : null;

  return experiences.filter((experience) => {
    const matchesSearch = !titlePattern || titlePattern.test(experience.title);
    const matchesCategory =
      !category || experience.category.toLowerCase() === category.toLowerCase();
    const country = experience.destination.split(",").at(-1)?.trim() ?? "";
    const matchesDestination =
      !destination || country.toLowerCase() === destination.toLowerCase();

    return matchesSearch && matchesCategory && matchesDestination;
  });
};
