import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery, setCurrentPage } from "../redux/Features/searchSlice";

const SearchBar = () => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();

    dispatch(setCurrentPage(1));
    dispatch(setQuery(search));

    setSearch("");
  };

  return (
    <div className="flex justify-center items-center min-h-[30vh] px-4">
      <form onSubmit={submitHandler} className="flex w-full max-w-2xl gap-3">
        <input
          required
          type="text"
          placeholder="Enter anything..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-5 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all duration-200"
        />

        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-md cursor-pointer"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
