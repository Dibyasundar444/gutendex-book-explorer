const BASE_URL = import.meta.env?.VITE_GUTENDEX_API_BASE_URL;
const responseCache = new Map();

const ALLOWED_LANGUAGES = new Set(["", "en", "fr", "fi", "de"]);
const ALLOWED_TOPICS = new Set(["", "fiction", "children", "science fiction", "poetry"]);
const ALLOWED_SORT = new Set(["popular", "ascending", "descending"]);

export function buildBooksUrl() {
  const url = new URL("/books", BASE_URL);
  return url.toString();
};

export function sanitizeFilters(raw) {
    const pageNum = Number.parseInt(raw.page, 10);
    const page = Number.isFinite(pageNum) && pageNum > 0 ? pageNum : 1;
    const search = typeof raw.search === "string" ? raw.search.trim() : "";
    const languages = ALLOWED_LANGUAGES.has(raw.languages) ? raw.languages : "";
    const topic = ALLOWED_TOPICS.has(raw.topic) ? raw.topic : "";
    const sort = ALLOWED_SORT.has(raw.sort) ? raw.sort : "popular";

    return {
        search,
        languages,
        topic,
        sort,
        page,
    };
}

export function buildGutendexUrl(filters) {
    const params = new URLSearchParams();

    if (filters.search) params.set("search", filters.search);
    if (filters.languages) params.set("languages", filters.languages);
    if (filters.topic) params.set("topic", filters.topic);
    if (filters.sort && filters.sort !== "popular") params.set("sort", filters.sort);
    if (filters.page > 1) params.set("page", String(filters.page));

    const queryString = params.toString();
    return queryString ? `${buildBooksUrl()}?${queryString}` : buildBooksUrl();
}

export async function fetchBooks(filters, signal) {
    const url = buildGutendexUrl(filters);

    if (responseCache.has(url)) {
        return responseCache.get(url);
    }

    const response = await fetch(url, { signal });

    if (!response.ok) {
        throw new Error(`Failed to fetch books (HTTP ${response.status})`);
    }

    const data = await response.json();
    responseCache.set(url, data);
    return data;
}