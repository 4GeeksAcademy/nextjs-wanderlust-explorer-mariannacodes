import { CATEGORIES } from "@/types/experience";

interface FilterBarProps {
  category: string;
  destination: string;
  destinations: string[];
  onCategoryChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
  onClear: () => void;
  hasActiveFilters: boolean;
}

const FilterBar = ({
  category,
  destination,
  destinations,
  onCategoryChange,
  onDestinationChange,
  onClear,
  hasActiveFilters,
}: FilterBarProps) => (
  <div className="space-y-4">
    <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {[{ label: "Todas", value: "" }, ...CATEGORIES.map((value) => ({ label: value, value }))].map(
        ({ label, value }) => {
          const active = category.toLowerCase() === value.toLowerCase();
          return (
            <button
              aria-pressed={active}
              className={`shrink-0 rounded-full px-4 py-2 text-sm ${
                active ? "bg-brand text-white" : "border bg-white"
              }`}
              key={label}
              onClick={() => onCategoryChange(value)}
              type="button"
            >
              {label}
            </button>
          );
        },
      )}
    </div>
    <div className="flex flex-wrap items-end gap-3">
      <label className="flex flex-col gap-1 text-sm" htmlFor="destination-filter">
        Destino
        <select
          className="rounded-lg border bg-white px-3 py-2"
          id="destination-filter"
          onChange={(event) => onDestinationChange(event.target.value)}
          value={destination}
        >
          <option value="">Todos los destinos</option>
          {destinations.map((country) => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>
      </label>
      {hasActiveFilters && (
        <button className="px-3 py-2 text-sm text-brand hover:underline" onClick={onClear} type="button">
          Limpiar filtros
        </button>
      )}
    </div>
  </div>
);

export default FilterBar;
