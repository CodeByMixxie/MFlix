export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const style =
    "rounded-full bg-olive px-5 py-2 font-bold text-plum-900 disabled:opacity-40";

  return (
    <nav className="mt-10 flex items-center justify-center gap-4">
      <button className={style} disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      <span>Page {page} of {totalPages}</span>
      <button className={style} disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </nav>
  );
}