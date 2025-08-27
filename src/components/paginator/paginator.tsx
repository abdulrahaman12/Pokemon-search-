"use client";
interface PaginatorProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Paginator({
  currentPage,
  totalPages,
  onPageChange,
}: PaginatorProps) {
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <>
      <div className="flex justify-center gap-4 mt-4 items-center">
        <button
          disabled={isFirstPage}
          onClick={() => onPageChange(currentPage - 1)}
          className={`px-3 py-1 rounded-md border transition-colors ${
            isFirstPage
              ? "bg-white text-gray-800 cursor-not-allowed opacity-60"
              : "bg-black text-yellow-400 hover:bg-yellow-50 hover:text-black"
          }`}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={isLastPage}
          onClick={() => onPageChange(currentPage + 1)}
          className={`px-3 py-1 rounded-md border transition-colors ${
            isLastPage
              ? "bg-white text-gray-800 cursor-not-allowed opacity-60"
              : "bg-black text-yellow-400 hover:bg-yellow-50 hover:text-black"
          }`}
        >
          Next
        </button>
      </div>
    </>
  );
}

export default Paginator;
