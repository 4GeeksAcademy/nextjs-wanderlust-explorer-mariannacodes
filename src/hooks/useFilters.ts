"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import { filterExperiences, type ExperienceFilters } from "@/lib/filters";

export const useFilters = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const filters: ExperienceFilters = {
    search: searchParams.get("search") ?? "",
    category: searchParams.get("category") ?? "",
    destination: searchParams.get("destination") ?? "",
  };

  const updateFilter = (key: keyof ExperienceFilters, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const clearFilters = () => router.replace(pathname, { scroll: false });
  const hasActiveFilters = Object.values(filters).some(Boolean);
  const filteredExperiences = filterExperiences(experiences, filters);

  return {
    filters,
    updateFilter,
    clearFilters,
    hasActiveFilters,
    filteredExperiences,
  };
};
