import { useCallback, useEffect, useState } from "react";
import { sanitizeFilters } from "../api/gutendex";

// Read filters from URL and sanitize them
function readFiltersFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return sanitizeFilters({
        search: params.get("search") || "",
        languages: params.get("languages") || "",
        topic: params.get("topic") || "",
        sort: params.get("sort") || "popular",
        page: params.get("page") || "1",
    });
}

// Write filters to URL without reloading the page
function writeFiltersToUrl(filters) {
    const params = new URLSearchParams();

    if (filters.search) params.set("search", filters.search);
    if (filters.languages) params.set("languages", filters.languages);
    if (filters.topic) params.set("topic", filters.topic);
    if (filters.sort && filters.sort !== "popular") params.set("sort", filters.sort);
    if (filters.page > 1) params.set("page", String(filters.page));

    const searchStr = params.toString();
    const nextUrl = searchStr ? `${window.location.pathname}?${searchStr}` : window.location.pathname;
    const currentUrl = `${window.location.pathname}${window.location.search}`;

    if (nextUrl !== currentUrl) {
        window.history.pushState(null, "", nextUrl);
    }
}

// Custom hook to manage URL filters
export function useUrlFilters() {
    const [filters, setFilters] = useState(readFiltersFromUrl);

    useEffect(() => {
        const handlePopState = () => {
            setFilters(readFiltersFromUrl());
        };

        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, []);

    const updateFilters = useCallback((partialUpdates) => {
        setFilters((prev) => {
            const hasPageExplicitly = Object.prototype.hasOwnProperty.call(partialUpdates, "page");
            const next = sanitizeFilters({
                ...prev,
                ...partialUpdates,
                page: hasPageExplicitly ? partialUpdates.page : 1,
            });
            writeFiltersToUrl(next);
            return next;
        });
    }, []);

    const resetFilters = useCallback(() => {
        const clean = sanitizeFilters({
            search: "",
            languages: "",
            topic: "",
            sort: "popular",
            page: 1,
        });
        writeFiltersToUrl(clean);
        setFilters(clean);
    }, []);

    return { filters, updateFilters, resetFilters };
}