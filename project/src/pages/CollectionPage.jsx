import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import CollectionCard from "../components/CollectionCard";
import CollectionPagination from "../pages/CollectionPagination";

import { clearCollection } from "../redux/Features/collectionSlice";

const CollectionPage = () => {
  const dispatch = useDispatch();

  const collection = useSelector((state) => state.collection.items);

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 20;

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = collection.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(collection.length / itemsPerPage);

  const handleClearCollection = () => {
    toast(
      ({ closeToast }) => (
        <div className="space-y-3">
          <p className="font-medium text-white">⚠️ Remove all saved items?</p>

          <p className="text-sm text-gray-300">This action cannot be undone.</p>

          <div className="flex gap-2">
            <button
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-white"
              onClick={() => {
                dispatch(clearCollection());

                toast.success("🗑️ Collection Cleared Successfully");

                closeToast();
              }}
            >
              Yes, Clear All
            </button>

            <button
              className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-lg text-white"
              onClick={closeToast}
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        autoClose: false,
        closeOnClick: false,
      },
    );
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen pt-28 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
            <div>
              <h1 className="text-4xl font-bold bg-linear-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                My Collection
              </h1>

              <p className="text-gray-400 mt-2">Your saved photos and videos</p>
            </div>

            {collection.length > 0 && (
              <button
                onClick={handleClearCollection}
                className="mt-4 md:mt-0 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl font-medium transition-all active:scale-95"
              >
                Clear Collection
              </button>
            )}
          </div>

          {collection.length === 0 ? (
            <div className="flex justify-center mt-20">
              <h2 className="text-2xl text-gray-400">No Saved Items</h2>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {currentItems.map((item) => (
                  <CollectionCard key={item.id} item={item} />
                ))}
              </div>

              {collection.length > 20 && (
                <CollectionPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  setCurrentPage={setCurrentPage}
                />
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CollectionPage;
