import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setActiveTabs, setCurrentPage } from "../redux/Features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "videos"];

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const activeTab = useSelector((state) => state.search.activeTab);

  const handleTabChange = (tab) => {
    dispatch(setCurrentPage(1));
    dispatch(setActiveTabs(tab));

    if (tab === "photos") {
      navigate("/photos");
    }

    if (tab === "videos") {
      navigate("/videos");
    }
  };

  return (
    <div className="flex justify-center">
      <div className="flex p-1 bg-gray-800/70 backdrop-blur-md rounded-2xl border border-gray-700 shadow-xl">
        {tabs.map((elem) => (
          <button
            key={elem}
            onClick={() => handleTabChange(elem)}
            className={`
              cursor-pointer px-8 py-3 rounded-xl font-semibold capitalize
              transition-all duration-300
              ${
                activeTab === elem
                  ? "bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }
            `}
          >
            {elem}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tabs;
