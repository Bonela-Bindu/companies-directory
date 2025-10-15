import React from "react";

const Pagination = ({ currentPage, totalPages, setCurrentPage }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center gap-2 mt-6 flex-wrap">
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => setCurrentPage(p)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
            p === currentPage
              ? "bg-blue-600 text-white shadow-md"
              : "bg-white border border-gray-300 text-gray-700 hover:bg-blue-100"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
