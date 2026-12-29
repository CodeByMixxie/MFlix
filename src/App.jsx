import { useState } from "react";
import MovieCard from "./components/MovieCard";

export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState("idle");

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setStatus("loading");

    try {
      const res = await fetch(
        `/api/tmdb?path=search/movie&query=${encodeURIComponent(query.trim())}`
      );
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setMovies(data.results);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-4 py-16 text-center">
      <p className="font-display text-3xl text-blush mb-6">MFLIX</p>
      <p className="text-2xl font-bold">FIND YOUR</p>
      <h1 className="font-display italic text-7xl text-olive">NEXT WATCH</h1>

      <form onSubmit={handleSearch} className="mt-8 mx-auto flex max-w-2xl gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a movie..."
          aria-label="Movie name"
          className="flex-1 min-w-0 rounded-full bg-cream text-plum-900 px-5 py-3 outline-none focus:ring-4 focus:ring-olive"
        />
        <button
          disabled={status === "loading"}
          className="rounded-full bg-olive text-plum-900 font-bold px-6 py-3 disabled:opacity-50"
        >
          Search
        </button>
      </form>

      <div className="mt-8 text-blush">
        {status === "loading" && <p>Rolling the film...</p>}
        {status === "error" && <p>Something broke. Try again.</p>}
        {status === "done" && movies.length === 0 && <p>No movies found.</p>}
        {status === "done" && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}