import { useRef } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addCollection } from "../redux/Features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();

  const addToCollection = (item) => {
    dispatch(addCollection(item));

    toast.success("✨ Added to Collection", {
      icon: "📁",
    });
  };

  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (item.type === "video" && videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (item.type === "video" && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className="bg-gray-900 rounded-xl overflow-hidden shadow-lg cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {item.type === "photo" ? (
        <img
          src={item.src}
          alt={item.title}
          className="w-full h-56 object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          src={item.src}
          poster={item.thumbnail}
          muted
          playsInline
          preload="metadata"
          className="w-full h-56 object-cover"
        />
      )}

      <div className="p-3">
        <h3 className="text-white text-sm font-medium line-clamp-2">
          {item.title}
        </h3>

        <p className="text-xs text-gray-400 mt-2 capitalize">{item.type}</p>

        <button
          onClick={() => addToCollection(item)}
          className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg cursor-pointer active:scale-95 transition"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
