import { Link } from "react-router";
import MovieCard from "../components/MovieCard";
import useWatchlist from "../hooks/useWatchlist";

export default function Watchlist() {
  const { list } = useWatchlist();

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-4 py-10">
      <Link to="/" className="text-olive font-bold">Go back to homepage</Link>
      <h1 className="mt-4 mb-8 text-center font-display italic text-6xl text-olive">
        YOUR WATCHLIST
      </h1>

      {list.length === 0 ? (
        <p className="text-center text-blush">Nothing here yet. Go find something good 🍿</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {list.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}