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
```

## How to Run Locally

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (comes bundled with Node.js)

### Setup & Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Dibyasundar444/gutendex-book-explorer.git
   cd gutendex-book-explorer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional):**
   The app defaults to `https://gutendex.com` automatically. To set or override it locally, create or modify `.env` or `.env.local` file in the project root:
   ```env
   VITE_GUTENDEX_API_BASE_URL=https://gutendex.com
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Previews the production build locally |
