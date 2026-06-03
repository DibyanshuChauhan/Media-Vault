import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideos } from "../api/mediaApi";
import {
  clearResults,
  setError,
  setLoading,
  setResults,
} from "../redux/Features/searchSlice";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const dispatch = useDispatch();

  const { query, activeTab, results, loading, error, currentPage } =
    useSelector((state) => state.search);

  useEffect(() => {
    const getData = async () => {
      if (!query.trim()) {
        dispatch(setResults([]));
        return;
      }

      try {
        dispatch(clearResults());
        dispatch(setLoading());

        let data = [];

        switch (activeTab) {
          case "photos": {
            const response = await fetchPhotos(query, currentPage, 20);

            data = (response?.results || []).map((item) => ({
              id: item.id,
              type: "photo",
              title: item.alt_description || "Untitled Photo",
              thumbnail: item.urls.small,
              src: item.urls.regular,
            }));

            break;
          }

          case "videos": {
            const response = await fetchVideos(query, currentPage, 20);

            data = (response?.videos || []).map((item) => ({
              id: item.id,
              type: "video",
              title: item.user?.name || "Untitled Video",
              thumbnail: item.image,
              src: item.video_files?.[0]?.link || "",
            }));

            break;
          }

          default:
            data = [];
        }

        dispatch(setResults(data));
      } catch (err) {
        dispatch(setError(err.message || "Something went wrong"));
      }
    };

    getData();
  }, [query, activeTab, currentPage, dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center mt-10">
        <h1 className="text-lg font-semibold">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center mt-10">
        <h1 className="text-red-500 font-semibold">{error}</h1>
      </div>
    );
  }

  if (!results.length) {
    return (
      <div className="flex justify-center mt-10">
        <h1 className="text-gray-400">No results found.</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {results.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ResultGrid;
