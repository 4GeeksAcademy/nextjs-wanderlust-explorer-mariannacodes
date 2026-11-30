import type { Experience } from "@/types/experience";
import { experiences } from "@/data/experiences";

export const getExperienceById = (id: string): Experience | undefined =>
  experiences.find((experience) => experience.id === id);

export const getDestinations = (): string[] =>
  Array.from(
    new Set(
      experiences.map((experience) => experience.destination.split(", ").at(-1) ?? ""),
    ),
  ).sort((firstCountry, secondCountry) => firstCountry.localeCompare(secondCountry));