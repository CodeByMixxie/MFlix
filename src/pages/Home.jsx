import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function Home() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const page = Number(params.get("page")) || 1;
  const key = `${q}|${page}`;
  const [result, setResult] = useState({ key: "", movies: [], totalPages: 0, error: false });
  const loading = q !== "" && result.key !== key;

  useEffect(() => {
    if (!q) return;
    const controller = new AbortController();

    fetch(`/api/tmdb?path=search/movie&query=${encodeURIComponent(q)}&page=${page}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) =>
        setResult({
          key: `${q}|${page}`,
          movies: data.results,
          totalPages: Math.min(data.total_pages, 500),
          error: false,
        })
      )
      .catch((err) => {
        if (err.name !== "AbortError") {
          setResult({ key: `${q}|${page}`, movies: [], totalPages: 0, error: true });
        }
      });

    return () => controller.abort();
  }, [q, page]);

  function handleSearch(e) {
    e.preventDefault();
    const text = new FormData(e.target).get("q").trim();
    if (text) setParams({ q: text });
  }

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-4 py-16 text-center">
      <Link to="/watchlist" className="block text-right font-bold text-olive">
        My watchlist
      </Link>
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
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {result.movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
            <Pagination
              page={page}
              totalPages={result.totalPages}
              onChange={(next) => {
                setParams({ q, page: next });
                window.scrollTo(0, 0);
              }}
            />
          </>
        )}
      </div>
    </main>
  );
}