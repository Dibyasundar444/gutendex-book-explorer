# Gutendex Book Explorer

A responsive React web application for searching, filtering, sorting, and exploring public-domain books from the [Gutendex API](https://gutendex.com/) (Project Gutenberg catalog).

## Features

- **Server-Side Search & Filtering:** Search by title or author name (`search`), filter by language (`en`, `fr`, `fi`, `de`), filter by subject/bookshelf (`fiction`, `children`, `science fiction`, `poetry`), and sort by popularity or Project Gutenberg ID (`popular`, `ascending`, `descending`).
- **URL Query String Sync:** Syncs active search, filter, sort, and page parameters directly with the browser URL (`/?search=holmes&languages=en&topic=fiction&sort=popular&page=2`) for shareable links and browser back/forward navigation.
- **Debounced Search Input:** Prevents unnecessary API requests on every keystroke while keeping pagination reset cleanly on filter updates.
- **Responsive Grid & List Views:** Displays book title, primary author, supported languages, download count, and cover artwork with graceful fallbacks when cover images or authors are missing.
- **Book Preview & Reading Formats:** Inspect book details and open browser-readable formats (`text/html`, `text/plain`) or download eBooks (`application/epub+zip`) directly from Project Gutenberg.
- **Resilient Data Fetching:** Implements `AbortController` request cancellation, client-side `Map` caching for repeat queries, non-jarring loading states, and friendly error recovery for upstream public API timeouts.

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **API:** [Gutendex REST API](https://gutendex.com/books/)

## Project Structure

```text
src/
├── api/          # Gutendex API URL builder, fetch wrapper, and response normalization
├── components/   # Reusable UI components (BookCard, FilterBar, Pagination, Modal, Skeletons)
├── hooks/        # Custom hooks (debouncing, URL query state synchronization)
├── App.jsx       # Main application layout and state orchestration
└── main.jsx      # Application entry point