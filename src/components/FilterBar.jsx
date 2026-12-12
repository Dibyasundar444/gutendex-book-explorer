import { LayoutGrid, List, RotateCcw, Search, X } from "lucide-react";

const LANGUAGE_OPTIONS = [
    { value: "", label: "All Languages" },
    { value: "en", label: "English" },
    { value: "fr", label: "French" },
    { value: "fi", label: "Finnish" },
    { value: "de", label: "German" },
];

const TOPIC_OPTIONS = [
    { value: "", label: "All Topics" },
    { value: "fiction", label: "Fiction" },
    { value: "children", label: "Children" },
    { value: "science fiction", label: "Science Fiction" },
    { value: "poetry", label: "Poetry" },
];

const SORT_OPTIONS = [
    { value: "popular", label: "Popular" },
    { value: "ascending", label: "ID Ascending" },
    { value: "descending", label: "ID Descending" },
];

export function FilterBar({
    searchInput,
    onSearchInputChange,
    languages,
    topic,
    sort,
    viewMode,
    onViewModeChange,
    onFilterChange,
    onReset,
}) {
    const hasActiveFilters = Boolean(
        searchInput.trim() || languages || topic || (sort && sort !== "popular")
    );

    return (
        <section className="rounded-2xl border border-[#E5DDD3] bg-[#FDFBF7] p-3.5 shadow-2xs">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                <div className="relative md:col-span-4">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C7E72]" />
                    <input
                        type="text"
                        value={searchInput}
                        onChange={(e) => onSearchInputChange(e.target.value)}
                        placeholder="Search by title or author (e.g., Sherlock Holmes, Austen)..."
                        aria-label="Search by title or author"
                        className="w-full rounded-xl border border-[#E2D9CE] bg-white py-2.5 pr-8 pl-10 text-sm text-[#29221C] placeholder:text-[#9C8E82] focus:border-[#8E3B2E] focus:ring-2 focus:ring-[#8E3B2E]/15 focus:outline-none"
                    />
                    {searchInput && (
                        <button
                            type="button"
                            onClick={() => onSearchInputChange("")}
                            aria-label="Clear search"
                            className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#9C8E82] hover:text-[#29221C]"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>

                <div className="md:col-span-2">
                    <select
                        value={languages}
                        onChange={(e) => onFilterChange({ languages: e.target.value })}
                        aria-label="Language filter"
                        className="w-full rounded-xl border border-[#E2D9CE] bg-white px-3.5 py-2.5 text-sm text-[#29221C] focus:border-[#8E3B2E] focus:ring-2 focus:ring-[#8E3B2E]/15 focus:outline-none"
                    >
                        {LANGUAGE_OPTIONS.map((opt) => (
                            <option key={opt.value || "all"} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="md:col-span-2">
                    <select
                        value={topic}
                        onChange={(e) => onFilterChange({ topic: e.target.value })}
                        aria-label="Topic filter"
                        className="w-full rounded-xl border border-[#E2D9CE] bg-white px-3.5 py-2.5 text-sm text-[#29221C] focus:border-[#8E3B2E] focus:ring-2 focus:ring-[#8E3B2E]/15 focus:outline-none"
                    >
                        {TOPIC_OPTIONS.map((opt) => (
                            <option key={opt.value || "all"} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="md:col-span-2">
                    <select
                        value={sort}
                        onChange={(e) => onFilterChange({ sort: e.target.value })}
                        aria-label="Sort books"
                        className="w-full rounded-xl border border-[#E2D9CE] bg-white px-3.5 py-2.5 text-sm text-[#29221C] focus:border-[#8E3B2E] focus:ring-2 focus:ring-[#8E3B2E]/15 focus:outline-none"
                    >
                        {SORT_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center justify-end gap-2 md:col-span-2">
                    <div className="inline-flex rounded-xl border border-[#E2D9CE] bg-[#F5EFE6] p-1">
                        <button
                            type="button"
                            onClick={() => onViewModeChange("grid")}
                            aria-label="Grid view"
                            aria-pressed={viewMode === "grid"}
                            className={`rounded-lg p-1.5 transition ${viewMode === "grid"
                                ? "bg-white text-[#8E3B2E] shadow-2xs"
                                : "text-[#7D7065] hover:text-[#29221C]"
                                }`}
                        >
                            <LayoutGrid className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => onViewModeChange("list")}
                            aria-label="List view"
                            aria-pressed={viewMode === "list"}
                            className={`rounded-lg p-1.5 transition ${viewMode === "list"
                                ? "bg-white text-[#8E3B2E] shadow-2xs"
                                : "text-[#7D7065] hover:text-[#29221C]"
                                }`}
                        >
                            <List className="h-4 w-4" />
                        </button>
                    </div>

                    {hasActiveFilters && (
                        <button
                            type="button"
                            onClick={onReset}
                            className="inline-flex items-center gap-1 rounded-xl border border-[#E2D9CE] bg-white px-2.5 py-2 text-xs font-medium text-[#665A50] hover:bg-[#F5EFE6] hover:text-[#29221C]"
                        >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Reset
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}