import React from "react";

export default function Pagination({ totalItems, itemsPerPage, page, setPage }) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div className="pagination">
      {pages.map(p => (
        <button
          key={p}
          className={`btn ${p === page ? "active" : ""}`}
          onClick={() => setPage(p)}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
