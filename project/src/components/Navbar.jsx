import { NavLink } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setActiveTabs } from "../redux/Features/searchSlice";

const Navbar = () => {
  const dispatch = useDispatch();

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div>
          <NavLink
            to="/"
            className="text-2xl font-bold bg-linear-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent"
          >
            MediaVault
          </NavLink>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            onClick={() => dispatch(setActiveTabs("photos"))}
            className={({ isActive }) =>
              isActive
                ? "text-blue-400 font-semibold"
                : "text-slate-300 hover:text-blue-400 transition duration-300"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/photos"
            onClick={() => dispatch(setActiveTabs("photos"))}
            className={({ isActive }) =>
              isActive
                ? "text-blue-400 font-semibold"
                : "text-slate-300 hover:text-blue-400 transition duration-300"
            }
          >
            Photos
          </NavLink>

          <NavLink
            to="/videos"
            onClick={() => dispatch(setActiveTabs("videos"))}
            className={({ isActive }) =>
              isActive
                ? "text-blue-400 font-semibold"
                : "text-slate-300 hover:text-blue-400 transition duration-300"
            }
          >
            Videos
          </NavLink>

          <NavLink
            to="/collection"
            className={({ isActive }) =>
              isActive
                ? "text-blue-400 font-semibold"
                : "text-slate-300 hover:text-blue-400 transition duration-300"
            }
          >
            Saved
          </NavLink>
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-linear-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold">
            D
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
