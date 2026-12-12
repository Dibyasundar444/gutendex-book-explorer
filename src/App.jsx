import { AlertCircle, ArrowLeft, BookOpen, Home, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchBooks } from "./api/gutendex";
import { BookCard } from "./components/BookCard";
import { BookModal } from "./components/BookModal";
import { FilterBar } from "./components/FilterBar";
import { Pagination } from "./components/Pagination";
import { SkeletonGrid } from "./components/SkeletonGrid";
import { useDebounce } from "./hooks/useDebounce";
import { useUrlFilters } from "./hooks/useUrlFilters";

export default function App() {
  const { filters, updateFilters, resetFilters } = useUrlFilters();
  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 400);

  const [viewMode, setViewMode] = useState("grid");
  const [books, setBooks] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isRefetching, setIsRefetching] = useState(false);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [selectedBook, setSelectedBook] = useState(null);

  // on page change, scroll to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [filters.page]);

  // sync search input with URL filter
  useEffect(() => {
    setSearchInput(filters.search);
  }, [filters.search]);

  // update URL filter when debounced search input changes
  useEffect(() => {
    if (debouncedSearch === searchInput && debouncedSearch !== filters.search) {
      updateFilters({ search: debouncedSearch });
    }
  }, [debouncedSearch, searchInput, filters.search, updateFilters]);

  useEffect(() => {
    const controller = new AbortController();
    const hasExistingBooks = books.length > 0;

    if (hasExistingBooks) {
      setIsRefetching(true);
    } else {
      setIsLoading(true);
    }
    setError(null);

    fetchBooks(filters, controller.signal)
      .then((data) => {
        setBooks(Array.isArray(data.results) ? data.results : []);
        setTotalCount(typeof data.count === "number" ? data.count : 0);
        setHasNext(Boolean(data.next));
        setHasPrevious(Boolean(data.previous));
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setBooks([]);
        setError(
          `${err.message || "Failed to fetch"}. Please check your internet connection or try again in a moment.`
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
          setIsRefetching(false);
        }
      });

    return () => controller.abort();
  }, [filters.search, filters.languages, filters.topic, filters.sort, filters.page, retryCount]);

  const handleResetAll = () => {
    setSearchInput("");
    resetFilters();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#29221C]">
      {isRefetching && (
        <div
          aria-hidden="true"
          className="fixed top-0 right-0 left-0 z-40 h-1 bg-[#EFE7DC]"
        >
          <div className="h-full w-1/2 animate-pulse bg-[#8E3B2E]" />
        </div>
      )}

      <header className="border-b border-[#E6DFD5] bg-[#FDFBF7]">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-editorial text-2xl font-bold tracking-tight text-[#1F1914]">
              Gutendex Book Explorer
            </h1>
            <p className="text-sm text-[#7A6E63]">
              Browse public-domain books from Project Gutenberg
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-1.5 text-center text-xs font-medium text-[#7A6E63]">
            <BookOpen className="h-8 w-8" />
            <span>
              {isRefetching
                ? "Updating results..."
                : !isLoading && !error
                  ? `${totalCount.toLocaleString()}`
                  : ""}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        <FilterBar
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          languages={filters.languages}
          topic={filters.topic}
          sort={filters.sort}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onFilterChange={updateFilters}
          onReset={handleResetAll}
        />

        {isLoading ? (
          <SkeletonGrid viewMode={viewMode} />
        ) : error ? (
          <div
            role="alert"
            className="mx-auto my-8 flex max-w-lg flex-col items-center rounded-2xl border border-[#E6DFD5] bg-white px-8 py-12 text-center shadow-2xs"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F6E8E5] text-[#8E3B2E]">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h2 className="font-editorial mt-5 text-xl font-bold text-[#1F1914]">
              Unable to Load Books
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#7A6E63]">
              {error}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setRetryCount((c) => c + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#8E3B2E] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#752F24]"
              >
                <RotateCw className="h-4 w-4" />
                Retry Request
              </button>

              {filters.page > 1 && (
                <button
                  type="button"
                  onClick={() => updateFilters({ page: filters.page - 1 })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2D9CE] bg-white px-4 py-2.5 text-sm font-medium text-[#29221C] transition hover:bg-[#FAF7F2]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous Page
                </button>
              )}

              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2D9CE] bg-[#FDFBF7] px-4 py-2.5 text-sm font-medium text-[#29221C] transition hover:bg-[#F5EFE6]"
              >
                <Home className="h-4 w-4" />
                Back to Home
              </button>
            </div>
          </div>
        ) : books.length === 0 ? (
          <div className="rounded-2xl border border-[#E6DFD5] bg-white p-10 text-center shadow-2xs">
            <p className="font-editorial text-lg font-bold text-[#1F1914]">
              No books match your filters
            </p>
            <p className="mt-1 text-sm text-[#7A6E63]">
              Try adjusting your search query, language, or topic.
            </p>
            <button
              type="button"
              onClick={handleResetAll}
              className="mt-4 rounded-xl bg-[#8E3B2E] px-4 py-2 text-sm font-medium text-white hover:bg-[#752F24]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className={`transition-opacity duration-200 ${isRefetching ? "opacity-60" : "opacity-100"
              } ${viewMode === "list"
                ? "space-y-3"
                : "grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
              }`}
          >
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                viewMode={viewMode}
                onSelect={setSelectedBook}
              />
            ))}
          </div>
        )}

        {!isLoading && (books.length > 0 || filters.page > 1) && (
          <Pagination
            page={filters.page}
            hasPrevious={filters.page > 1 || hasPrevious}
            hasNext={!error && hasNext}
            isLoading={isRefetching}
            onPageChange={(nextPage) => updateFilters({ page: nextPage })}
          />
        )}
      </main>

      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
}