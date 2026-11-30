interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => (
  <div className="relative w-full">
    <label className="sr-only" htmlFor="experience-search">
      Buscar experiencias por título
    </label>
    <span aria-hidden="true" className="absolute left-5 top-1/2 -translate-y-1/2">
      🔍
    </span>
    <input
      className="w-full rounded-full border px-5 py-3 pl-12 focus:ring-2 focus:ring-brand"
      id="experience-search"
      onChange={(event) => onChange(event.target.value)}
      placeholder="Buscar experiencias por título…"
      type="search"
      value={value}
    />
  </div>
);

export default SearchBar;
