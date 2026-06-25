import {
  destinations,
  EXPERIENCE_CATEGORIES,
} from "@/lib/experience-filters";

interface FilterBarProps {
  category: string;
  destination: string;
  hasActiveFilters: boolean;
  onCategoryChange: (category: string) => void;
  onDestinationChange: (destination: string) => void;
  onClearFilters: () => void;
}

export function FilterBar({
  category,
  destination,
  hasActiveFilters,
  onCategoryChange,
  onDestinationChange,
  onClearFilters,
}: FilterBarProps) {
  return (
    <>
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Category</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCategoryChange("")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              !category
                ? "bg-teal-700 text-on-dark"
                : "bg-surface-muted text-foreground-muted hover:bg-stone-200 hover:text-foreground"
            }`}
          >
            All
          </button>
          {EXPERIENCE_CATEGORIES.map((item) => {
            const isActive = category.toLowerCase() === item.toLowerCase();

            return (
              <button
                key={item}
                type="button"
                onClick={() =>
                  onCategoryChange(isActive ? "" : item.toLowerCase())
                }
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-teal-700 text-on-dark"
                    : "bg-surface-muted text-foreground-muted hover:bg-stone-200 hover:text-foreground"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-xs">
          <label
            htmlFor="experience-destination"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Destination
          </label>
          <select
            id="experience-destination"
            value={destination}
            onChange={(event) => onDestinationChange(event.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-background px-4 py-2.5 text-sm text-foreground focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          >
            <option value="">All destinations</option>
            {destinations.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-sm font-medium text-teal-700 transition-colors hover:text-teal-800"
          >
            Clear filters
          </button>
        ) : null}
      </div>
    </>
  );
}
