import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";
import Pagination from "../components/Pagination";

import { setActiveTabs } from "../redux/Features/searchSlice";

const Home = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  const { query, results, loading } = useSelector((state) => state.search);

  useEffect(() => {
    switch (location.pathname) {
      case "/videos":
        dispatch(setActiveTabs("videos"));
        break;

      case "/photos":
      case "/":
      default:
        dispatch(setActiveTabs("photos"));
        break;
    }
  }, [location.pathname, dispatch]);

  return (
    <>
      <Navbar />
      <SearchBar />
      <Tabs />
      <ResultGrid />

      {!loading && query.trim() && results.length > 0 && <Pagination />}
    </>
  );
};

export default Home;
