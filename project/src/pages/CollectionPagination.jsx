const CollectionPagination = ({ currentPage, totalPages, setCurrentPage }) => {
  return (
    <div className="flex justify-center items-center gap-4 py-10">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage((prev) => prev - 1)}
        className="px-5 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 hover:bg-gray-700 disabled:opacity-50"
      >
        Prev
      </button>

      <div className="min-w-15 px-5 py-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-semibold text-center">
        {currentPage}
      </div>

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage((prev) => prev + 1)}
        className="px-5 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 hover:bg-gray-700 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default CollectionPagination;
