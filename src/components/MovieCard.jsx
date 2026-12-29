import { Link } from "react-router";
export default function MovieCard({ movie }) {
  const year = movie.release_date?.slice(0, 4) || "TBA";

  return (
    <Link to={`/movie/${movie.id}`} className="block text-left">
      <div className="aspect-[2/3] overflow-hidden rounded-xl bg-plum-600">
        {movie.poster_path ? (
          <img
            src={`/img/w342${movie.poster_path}`}
            alt={`${movie.title} poster`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-content-center p-3 text-center font-display text-3xl text-olive">
            {movie.title}
          </div>
        )}
      </div>
      <h2 className="mt-2 font-bold leading-tight text-cream">{movie.title}</h2>
      <p className="text-sm text-blush">
        {year}
        {movie.vote_count > 0 && (
          <span className="text-olive"> ★ {movie.vote_average.toFixed(1)}</span>
        )}
      </p>
    </Link>
  );
}