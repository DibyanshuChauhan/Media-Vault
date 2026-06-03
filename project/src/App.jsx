import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./pages/Home";
import CollectionPage from "./pages/CollectionPage";

const App = () => {
  return (
    <div className="min-h-screen w-full bg-linear-to-br from-slate-950 via-gray-900 to-black text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/photos" element={<Home />} />
        <Route path="/videos" element={<Home />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
      />
    </div>
  );
};

export default App;
