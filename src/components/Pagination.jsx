import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

export function Pagination({ page, hasPrevious, hasNext, isLoading, onPageChange }) {
    const [targetPage, setTargetPage] = useState(String(page));

    useEffect(() => {
        setTargetPage(String(page));
    }, [page]);

    const handleGoToPage = (e) => {
        e.preventDefault();
        const parsed = Number.parseInt(targetPage, 10);

        if (!Number.isFinite(parsed) || parsed < 1) {
            setTargetPage(String(page));
            return;
        }

        if (parsed !== page) {
            onPageChange(parsed);
        }
    };

    return (
        <nav
            aria-label="Pagination"
            className="mt-6 flex flex-col gap-3 rounded-xl border border-[#E6DFD5] bg-white px-4 py-3 shadow-2xs sm:flex-row sm:items-center sm:justify-between"
        >
            <span className="text-sm text-[#7A6E63]">
                Page <span className="font-semibold text-[#1F1914]">{page}</span>
            </span>

            <div className="flex flex-wrap items-center gap-3">
                <form onSubmit={handleGoToPage} className="flex items-center gap-2">
                    <label htmlFor="goto-page-input" className="text-xs font-medium text-[#7A6E63]">
                        Go to page
                    </label>
                    <input
                        id="goto-page-input"
                        type="number"
                        min={1}
                        step={1}
                        inputMode="numeric"
                        value={targetPage}
                        disabled={isLoading}
                        onChange={(e) => setTargetPage(e.target.value)}
                        aria-label="Go to page number"
                        className="w-20 rounded-lg border border-[#E2D9CE] bg-[#FDFBF7] px-2.5 py-1.5 text-sm text-[#1F1914] focus:border-[#8E3B2E] focus:ring-2 focus:ring-[#8E3B2E]/15 focus:outline-none disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="rounded-lg border border-[#E2D9CE] bg-[#F5EFE6] px-3 py-1.5 text-xs font-medium text-[#29221C] transition hover:bg-[#EAE0D2] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                        Go
                    </button>
                </form>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        disabled={!hasPrevious || isLoading}
                        onClick={() => onPageChange(page - 1)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E2D9CE] bg-white px-3 py-1.5 text-sm font-medium text-[#29221C] transition hover:bg-[#FAF7F2] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                        <ChevronLeft className="h-4 w-4" />
                        Previous
                    </button>

                    <button
                        type="button"
                        disabled={!hasNext || isLoading}
                        onClick={() => onPageChange(page + 1)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E2D9CE] bg-white px-3 py-1.5 text-sm font-medium text-[#29221C] transition hover:bg-[#FAF7F2] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                        Next
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </nav>
    );
}