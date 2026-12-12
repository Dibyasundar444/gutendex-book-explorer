import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";

export function BookModal({ book, onClose }) {

    // Close modal on Escape key press
    useEffect(() => {
        if (!book) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [book, onClose]);

    if (!book) return null;

    const coverUrl = book.formats?.["image/jpeg"];
    const formatEntries = Object.entries(book.formats || {}).filter(
        ([mime, url]) => !mime.startsWith("image/") && typeof url === "string"
    );

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4">
                    <h2 className="text-lg font-bold text-slate-900">{book.title}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="mt-4 flex flex-col gap-5 sm:flex-row">
                    {coverUrl && (
                        <img
                            src={coverUrl}
                            alt={book.title}
                            className="h-56 w-40 shrink-0 rounded-lg border border-slate-200 object-cover"
                        />
                    )}

                    <div className="space-y-2 text-sm text-slate-600">
                        <p>
                            <span className="font-semibold text-slate-800">Authors: </span>
                            {book.authors?.length
                                ? book.authors.map((a) => a.name).join("; ")
                                : "Unknown"}
                        </p>
                        <p>
                            <span className="font-semibold text-slate-800">Languages: </span>
                            {book.languages?.join(", ") || "N/A"}
                        </p>
                        <p>
                            <span className="font-semibold text-slate-800">Downloads: </span>
                            {(book.download_count || 0).toLocaleString()}
                        </p>
                        {book.subjects?.length > 0 && (
                            <p>
                                <span className="font-semibold text-slate-800">Subjects: </span>
                                {book.subjects.slice(0, 6).join(" • ")}
                            </p>
                        )}
                    </div>
                </div>

                {formatEntries.length > 0 && (
                    <div className="mt-6 border-t border-slate-100 pt-4">
                        <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                            Read & Download Formats
                        </h3>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                            {formatEntries.slice(0, 6).map(([mime, url]) => (
                                <a
                                    key={mime}
                                    href={url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-indigo-600 hover:bg-indigo-50"
                                >
                                    {mime}
                                    <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}