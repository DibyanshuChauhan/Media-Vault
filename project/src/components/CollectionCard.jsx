import { useRef } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { removeCollection } from "../redux/Features/collectionSlice";

const CollectionCard = ({ item }) => {
  const videoRef = useRef(null);
  const dispatch = useDispatch();

  const handleRemove = () => {
    toast(
      ({ closeToast }) => (
        <div className="space-y-3">
          <p className="font-medium">Remove this item from collection?</p>

          <div className="flex gap-2">
            <button
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-white"
              onClick={() => {
                dispatch(removeCollection(item.id));

                toast.success("🗑️ Removed Successfully");

                closeToast();
              }}
            >
              Yes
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
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="bg-gray-900/70 backdrop-blur-md border border-gray-800 rounded-2xl overflow-hidden shadow-xl hover:scale-[1.03] hover:border-blue-500/40 transition-all duration-300"
    >
      {item.type === "photo" ? (
        <img
          src={item.src}
          alt={item.title}
          className="w-full h-60 object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          src={item.src}
          poster={item.thumbnail}
          muted
          playsInline
          preload="metadata"
          className="w-full h-60 object-cover"
        />
      )}

      <div className="p-4">
        <h3 className="text-white font-semibold line-clamp-2 min-h-12">
          {item.title}
        </h3>

        <div className="flex justify-between items-center mt-3">
          <span className="px-3 py-1 text-xs rounded-full bg-blue-600/20 text-blue-400 capitalize">
            {item.type}
          </span>
        </div>

        <button
          onClick={handleRemove}
          className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl font-medium transition-all active:scale-95"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CollectionCard;
