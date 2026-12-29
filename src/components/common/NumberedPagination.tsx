import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

export interface NumberedPaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (newPage: number) => void;
  onPageSizeChange?: (newSize: number) => void;
  pageSizeOptions?: number[];
  itemLabel?: string;
  className?: string;
}

export const NumberedPagination: React.FC<NumberedPaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [12, 24, 48],
  itemLabel = 'experiences',
  className = ''
}) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const startItem = totalItems === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1;
  const endItem = Math.min(safeCurrentPage * pageSize, totalItems);

  // Generate numbered window with ellipsis
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safeCurrentPage > 3) {
        pages.push('...');
      }
      const start = Math.max(2, safeCurrentPage - 1);
      const end = Math.min(totalPages - 1, safeCurrentPage + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      if (safeCurrentPage < totalPages - 2) {
        pages.push('...');
      }
      pages.push(totalPages);
    }
    return pages;
  };

  const handlePageSelect = (page: number) => {
    if (page < 1 || page > totalPages || page === safeCurrentPage) return;
    onPageChange(page);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  return (
    <div className={`bg-white rounded-2xl p-4 sm:p-5 border border-[#D4AF77]/30 shadow-subtle flex flex-col md:flex-row items-center justify-between gap-4 ${className}`}>
      
      {/* Left: Dynamic Results Counter & Page Size Selector */}
      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 font-medium">
        <span>
          Showing <strong className="text-[#721C3B]">{startItem}–{endItem}</strong> of <strong className="text-[#222222]">{totalItems}</strong> {itemLabel}
        </span>

        {onPageSizeChange && (
          <div className="flex items-center gap-1.5 pl-3 border-l border-gray-200">
            <span className="text-gray-400">Per page:</span>
            <div className="inline-flex rounded-lg border border-gray-200 p-0.5 bg-[#FAF8F5]">
              {pageSizeOptions.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    onPageSizeChange(size);
                    onPageChange(1);
                  }}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-all ${
                    pageSize === size 
                      ? 'bg-[#721C3B] text-white shadow-xs' 
                      : 'text-gray-600 hover:text-[#721C3B]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right: Numbered Navigation Buttons */}
      <div className="flex items-center gap-1 sm:gap-1.5">
        
        {/* First Page */}
        <button
          onClick={() => handlePageSelect(1)}
          disabled={safeCurrentPage === 1}
          aria-label="First page"
          className="p-2 rounded-xl border border-gray-200 text-gray-600 hover:border-[#721C3B] hover:text-[#721C3B] disabled:opacity-30 disabled:pointer-events-none transition-all"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        {/* Previous Button */}
        <button
          onClick={() => handlePageSelect(safeCurrentPage - 1)}
          disabled={safeCurrentPage === 1}
          className="flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:border-[#721C3B] hover:text-[#721C3B] disabled:opacity-30 disabled:pointer-events-none transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {/* Numbered Page Buttons */}
        <div className="flex items-center gap-1">
          {getPageNumbers().map((item, idx) => {
            if (item === '...') {
              return (
                <span key={`ellipsis-${idx}`} className="px-2 py-1 text-gray-400 text-xs font-bold">
                  ...
                </span>
              );
            }
            const pageNum = Number(item);
            const isActive = pageNum === safeCurrentPage;
            return (
              <button
                key={`page-${pageNum}`}
                onClick={() => handlePageSelect(pageNum)}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-xs font-bold transition-all flex items-center justify-center ${
                  isActive
                    ? 'bg-[#721C3B] text-white shadow-sm ring-2 ring-[#721C3B]/20'
                    : 'bg-[#FAF8F5] text-gray-700 hover:bg-gray-100 hover:text-[#721C3B]'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          onClick={() => handlePageSelect(safeCurrentPage + 1)}
          disabled={safeCurrentPage === totalPages}
          className="flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:border-[#721C3B] hover:text-[#721C3B] disabled:opacity-30 disabled:pointer-events-none transition-all"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Last Page */}
        <button
          onClick={() => handlePageSelect(totalPages)}
          disabled={safeCurrentPage === totalPages}
          aria-label="Last page"
          className="p-2 rounded-xl border border-gray-200 text-gray-600 hover:border-[#721C3B] hover:text-[#721C3B] disabled:opacity-30 disabled:pointer-events-none transition-all"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>

      </div>
    </div>
  );
};
