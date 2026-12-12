import { BookOpen, Download, Globe, User } from "lucide-react";

const LANGUAGE_NAMES = {
    en: "English",
    fr: "French",
    fi: "Finnish",
    de: "German",
};

function formatAuthor(authors) {
    if (!Array.isArray(authors) || authors.length === 0) {
        return "Unknown Author";
    }
    const primary = authors[0].name || "Unknown Author";
    if (primary.includes(",")) {
        const [last, first] = primary.split(",").map((part) => part.trim());
        return first ? `${first} ${last}` : primary;
    }
    return primary;
}

function formatLanguages(codes) {
    if (!Array.isArray(codes) || codes.length === 0) {
        return "N/A";
    }
    return codes.map((code) => LANGUAGE_NAMES[code] || code.toUpperCase()).join(", ");
}

// Format download count into a compact string (e.g., 1.2K, 3.4M)
function formatCompactDownloads(count) {
    if (typeof count !== "number" || !Number.isFinite(count)) {
        return "0";
    }

    if (count >= 1_000_000) {
        return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
    }

    if (count >= 1_000) {
        return `${(count / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
    }

    return String(count);
}

export function BookCard({ book, viewMode, onSelect }) {
    const coverUrl = book.formats?.["image/jpeg"] || null;
    const authorName = formatAuthor(book.authors);
    const languageLabel = formatLanguages(book.languages);
    const downloads = typeof book.download_count === "number"
        ? book.download_count.toLocaleString()
        : "0";
    const compactDownloads = formatCompactDownloads(book.download_count);

    if (viewMode === "list") {
        return (
            <article
                onClick={() => onSelect(book)}
                className="flex cursor-pointer flex-col gap-4 rounded-xl border border-[#E6DFD5] bg-white p-4 shadow-2xs transition hover:border-indigo-300 hover:shadow-sm sm:flex-row sm:items-center"
            >
                <div className="h-28 w-20 shrink-0 overflow-hidden rounded-lg hover:border-[#8E3B2E]/40">
                    {coverUrl ? (
                        <img
                            src={coverUrl}
                            alt={book.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-400">
                            <BookOpen className="h-6 w-6" />
                        </div>
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <h2 className="line-clamp-1 text-base font-semibold text-slate-900">
                        {book.title}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                        <User className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span className="truncate">{authorName}</span>
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                            <Globe className="h-3.5 w-3.5 text-slate-400" />
                            {languageLabel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <Download className="h-3.5 w-3.5 text-slate-400" />
                            {downloads} downloads
                        </span>
                    </div>
                </div>
            </article>
        );
    }

    return (
        <article
            onClick={() => onSelect(book)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#E6DFD5] bg-white shadow-2xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-sm"
        >
            <div className="aspect-[4/3] w-full overflow-hidden hover:border-[#8E3B2E]/40">
                {coverUrl ? (
                    <img
                        src={coverUrl}
                        alt={book.title}
                        loading="lazy"
                        className="h-full w-full object-stretch transition duration-300 group-hover:scale-[1.02]"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-slate-400">
                        <BookOpen className="h-8 w-8" />
                        <span className="text-xs font-medium">No Cover Available</span>
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col justify-between p-3.5">
                <div>
                    <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900">
                        {book.title}
                    </h2>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-600">{authorName}</p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                        <Globe className="h-3.5 w-3.5 text-slate-400" />
                        {languageLabel}
                    </span>
                    <span
                        title={`${downloads} downloads`}
                        aria-label={`${downloads} downloads`}
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap"
                    >
                        <Download className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        {compactDownloads}
                    </span>
                </div>
            </div>
        </article>
    );
}