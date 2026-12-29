import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const [result, setResult] = useState({ q: "", movies: [], error: false });
  const loading = q !== "" && result.q !== q;

  useEffect(() => {
    if (!q) return;
    const controller = new AbortController();

    fetch(`/api/tmdb?path=search/movie&query=${encodeURIComponent(q)}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => setResult({ q, movies: data.results, error: false }))
      .catch((err) => {
        if (err.name !== "AbortError") setResult({ q, movies: [], error: true });
      });

    return () => controller.abort();
  }, [q]);

  function handleSearch(e) {
    e.preventDefault();
    const text = new FormData(e.target).get("q").trim();
    if (text) setParams({ q: text });
  }

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-4 py-16 text-center">
      <p className="font-display text-3xl text-blush mb-6">MFLIX</p>
      <p className="text-2xl font-bold">FIND YOUR</p>
      <h1 className="font-display italic text-7xl text-olive">NEXT WATCH</h1>

      <form key={q} onSubmit={handleSearch} className="mt-8 mx-auto flex max-w-2xl gap-2">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search a movie..."
          aria-label="Movie name"
          className="flex-1 min-w-0 rounded-full bg-cream text-plum-900 px-5 py-3 outline-none focus:ring-4 focus:ring-olive"
        />
        <button className="rounded-full bg-olive text-plum-900 font-bold px-6 py-3">
          Search
        </button>
      </form>

      <div className="mt-8 text-blush">
        {loading && <p>Rolling the film...</p>}
        {!loading && q && result.error && <p>Something broke. Refresh to retry.</p>}
        {!loading && q && !result.error && result.movies.length === 0 && (
          <p>No movies found.</p>
        )}
        {!loading && q && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {result.movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}