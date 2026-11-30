"use client";

import { useFavorites } from "@/hooks/useFavorites";
import { useFilters } from "@/hooks/useFilters";
import { getDestinations } from "@/lib/experiences";
import ExperienceGrid from "@/components/ExperienceGrid";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";

const ExperiencesExplorer = () => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const {
    filters,
    updateFilter,
    clearFilters,
    hasActiveFilters,
    filteredExperiences,
  } = useFilters();

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Explora experiencias</h1>
      </header>
      <SearchBar
        onChange={(value) => updateFilter("search", value)}
        value={filters.search}
      />
      <FilterBar
        category={filters.category}
        destination={filters.destination}
        destinations={getDestinations()}
        hasActiveFilters={hasActiveFilters}
        onCategoryChange={(value) => updateFilter("category", value)}
        onClear={clearFilters}
        onDestinationChange={(value) => updateFilter("destination", value)}
      />
      <p className="text-gray-500">
        {filteredExperiences.length} experiencias encontradas
      </p>
      <ExperienceGrid
        emptyMessage="No se encontraron resultados"
        experiences={filteredExperiences}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
    </section>
  );
};

export default ExperiencesExplorer;
