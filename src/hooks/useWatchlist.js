import { useState } from "react";

const KEY = "mflix-watchlist";

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function useWatchlist() {
  const [list, setList] = useState(read);

  const isSaved = (id) => list.some((m) => m.id === id);

  function toggle(movie) {
    const { id, title, poster_path, release_date, vote_average, vote_count } = movie;
    const next = isSaved(id)
      ? list.filter((m) => m.id !== id)
      : [...list, { id, title, poster_path, release_date, vote_average, vote_count }];

    setList(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  return { list, isSaved, toggle };
}