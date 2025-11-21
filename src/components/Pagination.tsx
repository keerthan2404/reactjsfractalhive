import React from 'react';

export default function Pagination({ page, totalPages, onPage }: { page: number; totalPages: number; onPage: (p: number) => void }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="flex gap-2 mt-4">
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPage(p)}
          disabled={p === page}
          className={`px-3 py-1 rounded-md text-sm ${p===page ? 'bg-white text-slate-900 font-semibold' : 'bg-white/6 text-white'}`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
