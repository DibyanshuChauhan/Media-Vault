import { useDispatch, useSelector } from "react-redux";
import { setCurrentPage } from "../redux/Features/searchSlice";

const Pagination = () => {
  const dispatch = useDispatch();

  const { currentPage } = useSelector((state) => state.search);

  const handlePrev = () => {
    if (currentPage > 1) {
      dispatch(setCurrentPage(currentPage - 1));
    }
  };

  const handleNext = () => {
    dispatch(setCurrentPage(currentPage + 1));
  };

  return (
    <div className="flex justify-center items-center gap-4 py-10">
      {/* Previous Button */}
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className="px-5 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        Prev
      </button>

      {/* Current Page */}
      <div className="min-w-15 px-5 py-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-semibold text-center">
        {currentPage}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        className="px-5 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 hover:bg-gray-700 transition-all"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
