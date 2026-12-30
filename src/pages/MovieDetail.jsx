import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import useWatchlist from "../hooks/useWatchlist";
export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isSaved, toggle } = useWatchlist();
  const [result, setResult] = useState({ id: null, movie: null });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/tmdb?path=movie/${id}&append_to_response=credits`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((movie) => setResult({ id, movie }))
      .catch((err) => {
        if (err.name !== "AbortError") setResult({ id, movie: null });
      });

    return () => controller.abort();
  }, [id]);

  const goBack = () =>
    location.key === "default" ? navigate("/") : navigate(-1);

  const { movie } = result;

  return (
    <main className="min-h-screen max-w-5xl mx-auto px-4 py-10">
      <button onClick={goBack} className="text-olive font-bold">← Back</button>

      {result.id !== id ? (
        <p className="mt-8 text-blush">Rolling the film...</p>
      ) : !movie ? (
        <p className="mt-8 text-blush">Couldn't load this movie.</p>
      ) : (
        <>
          <div className="mt-6 grid gap-8 md:grid-cols-[300px_1fr]">
            {movie.poster_path && (
              <img
                src={`/img/w500${movie.poster_path}`}
                alt={`${movie.title} poster`}
                className="w-full max-w-xs rounded-xl"
              />
            )}
            <div>
              <h1 className="font-display italic uppercase text-6xl text-olive">
                {movie.title}
              </h1>
              <p className="mt-2 text-blush">
                {movie.release_date?.slice(0, 4) || "TBA"}
                {movie.runtime > 0 && ` · ${movie.runtime} min`}
                {movie.vote_count > 0 && ` · ★ ${movie.vote_average.toFixed(1)}`}
              </p>
              <p className="mt-6 leading-relaxed">
                {movie.overview || "No plot available yet."}
              </p>
              <button
              onClick={() => toggle(movie)}
              className="mt-6 rounded-full bg-olive text-plum-900 font-bold px-6 py-3"
              >
                {isSaved(movie.id) ? "Saved" : "+ Add to watchlist"}
                </button>
            </div>
          </div>

          <h2 className="mt-10 font-display text-4xl text-blush">CAST</h2>
          <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {movie.credits?.cast.slice(0, 6).map((person) => (
              <li key={person.id} className="rounded-xl bg-plum-600 p-3">
                {person.profile_path && (
                  <img
                    src={`/img/w185${person.profile_path}`}
                    alt={person.name}
                    className="mb-2 w-full rounded-lg"
                  />
                )}
                <p className="font-bold">{person.name}</p>
                <p className="text-sm text-blush">{person.character}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}