import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPage: (p: number) => void;
  onPageSize?: (s: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ page, pageSize, total, onPage, onPageSize }) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (total === 0) return null;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);

  const pages: (number | string)[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) pages.push(i);
    else if (pages[pages.length - 1] !== '…') pages.push('…');
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#491039]/10">
      <div className="flex items-center gap-3 text-xs text-[#68606E] tabular-nums">
        <span>Showing <strong className="text-[#222222]">{start}–{end}</strong> of <strong className="text-[#222222]">{total}</strong></span>
        {onPageSize && (
          <select
            value={pageSize}
            onChange={(e) => onPageSize(Number(e.target.value))}
            className="px-2.5 py-1 rounded-lg bg-white border border-[#491039]/15 text-xs font-semibold text-[#222222]"
          >
            {[12, 24, 48].map((n) => (
              <option key={n} value={n}>{n} / page</option>
            ))}
          </select>
        )}
      </div>

      <div className="flex items-center gap-1">
        <button
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
          className="px-3 py-1.5 rounded-lg bg-white border border-[#491039]/15 text-xs font-semibold disabled:opacity-40 hover:border-[#491039] flex items-center gap-1"
        >
          <ChevronLeft className="w-3.5 h-3.5" /> Prev
        </button>
        {pages.map((p, idx) =>
          p === '…' ? (
            <span key={`e-${idx}`} className="px-2 text-xs text-[#68606E]">…</span>
          ) : (
            <button
              key={p}
              onClick={() => onPage(Number(p))}
              className={`min-w-[34px] h-8 px-2 rounded-lg text-xs font-bold transition-colors tabular-nums ${
                page === p
                  ? 'bg-[#491039] text-white'
                  : 'bg-white border border-[#491039]/15 text-[#222222] hover:border-[#491039]'
              }`}
            >
              {p}
            </button>
          )
        )}
        <button
          disabled={page >= totalPages}
          onClick={() => onPage(page + 1)}
          className="px-3 py-1.5 rounded-lg bg-white border border-[#491039]/15 text-xs font-semibold disabled:opacity-40 hover:border-[#491039] flex items-center gap-1"
        >
          Next <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
