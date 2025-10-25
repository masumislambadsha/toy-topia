import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "../Firebase/firebase.config";
import { AuthContext } from "../Context/AuthProvider";
import { Bounce, toast } from "react-toastify";

const Navbar = () => {
  const { user, setUser } = useContext(AuthContext);
  const [showName, setShowName] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    signOut(auth).then(() => setUser(null));
    toast.success("Logged Out!", {
          position: "bottom-center",
          transition: Bounce,
        });
  };

  return (
    <header className="bg-base-300 border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <svg
            width="40"
            height="40"
            viewBox="0 0 512 512"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="256" cy="256" r="256" fill="#E0E7FF" />
            <rect
              x="120"
              y="220"
              width="220"
              height="80"
              rx="20"
              fill="#A5B4FC"
            />
            <rect x="140" y="180" width="60" height="40" rx="10" fill="#fff" />
          </svg>
          <div>
            <span className=" btn-ghost text-xl font-bold bg-linear-to-b from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent px-0">
              ToyTopia
            </span>
            <span className="block text-xs text-gray-500 tracking-wide">
              Treasures
            </span>
          </div>
        </div>

        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-transform duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-gray-800 my-1 transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-transform duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>

        <nav className="hidden md:flex flex-1 justify-center space-x-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-medium ${
                isActive
                  ? "text-indigo-600 border-b-2 border-indigo-300 pb-0.5"
                  : "text-gray-700 hover:text-indigo-500 transition"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/alltoys"
            className={({ isActive }) =>
              `font-medium ${
                isActive
                  ? "text-indigo-600 border-b-2 border-indigo-300 pb-0.5"
                  : "text-gray-700 hover:text-indigo-500 transition"
              }`
            }
          >
            All Toys
          </NavLink>
          <NavLink
            to="/myprofile"
            className={({ isActive }) =>
              `font-medium ${
                isActive
                  ? "text-indigo-600 border-b-2 border-indigo-300 pb-0.5"
                  : "text-gray-700 hover:text-indigo-500 transition"
              }`
            }
          >
            My Profile
          </NavLink>
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <>
              <div
                className="relative flex items-center"
                onMouseEnter={() => setShowName(true)}
                onMouseLeave={() => setShowName(false)}
              >
                <img
                  referrerPolicy="no-referrer"
                  src={user.photoURL}
                  alt="User"
                  className="w-12 h-12 rounded-full border-3 border-indigo-600 shadow-sm cursor-pointer object-cover"
                />
                {showName && (
                  <span className="absolute left-12 top-1 z-50 px-3 py-1 bg-gray-800 text-white rounded text-xs whitespace-nowrap shadow">
                    {user.displayName}
                  </span>
                )}
              </div>
              <button
                onClick={handleLogout}
                className="btn rounded-lg px-[15px] py-[21px] bg-linear-to-b from-[#632EE3] to-[#9F62F2] text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="btn rounded-lg px-[15px] py-[21px] bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md px-5 py-4 space-y-4">
          {["/", "/alltoys", "/myprofile"].map((path, i) => (
            <NavLink
              key={i}
              to={path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block text-center font-medium py-2 rounded-md ${
                  isActive
                    ? "text-indigo-600 border-l-4 border-indigo-400 bg-indigo-50"
                    : "text-gray-700 hover:text-indigo-500"
                }`
              }
            >
              {path === "/"
                ? "Home"
                : path === "/alltoys"
                ? "All Toys"
                : "My Profile"}
            </NavLink>
          ))}

          <div className="flex flex-col items-center space-y-3 pt-4 border-t border-gray-100">
            {user ? (
              <>
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-12 h-12 rounded-full border-2 border-indigo-800 shadow-sm object-cover"
                />
                <span className="text-sm text-gray-600">{user.displayName}</span>
                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="bg-indigo-50 text-gray-700 border border-gray-200 hover:bg-indigo-100 focus:outline-none px-5 py-2 rounded-md font-medium w-full text-center transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="bg-indigo-50 text-gray-700 border border-gray-200 hover:bg-indigo-100 focus:outline-none px-5 py-2 rounded-md font-medium w-full text-center transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
