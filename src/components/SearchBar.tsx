interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div>
      <label
        htmlFor="experience-search"
        className="mb-2 block text-sm font-medium text-foreground"
      >
        Search by title
      </label>
      <input
        id="experience-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="e.g. sailing, food tour, glacier..."
        className="w-full rounded-xl border border-stone-300 bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-foreground-subtle focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
      />
    </div>
  );
}
