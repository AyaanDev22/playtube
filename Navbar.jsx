import React, { useEffect, useState } from "react";
import { FaBell, FaSearch, FaUserCircle, FaVideo, FaHome, FaFire, FaPlay, FaUser } from "react-icons/fa";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuthStore, useChannelStore } from "../Zustand";

const Navbar = ({ children }) => {
  const { user, loading, logout } = useAuthStore();
  const { channel, fetchChannel } = useChannelStore();
  const [menu, setMenu] = useState(false);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
const location =useLocation()
  useEffect(() => {
    if (user?._id) fetchChannel(user._id);
  }, [user?._id, fetchChannel]);

  // handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?query=${encodeURIComponent(query)}`);
    }
  };
const menuitems = [
  { name: "Home", path: "/", icon: <FaHome /> },
  { name: "Subscriptions", path: channel?._id ? `/subscriptions/${channel._id}` : "/", icon: <FaPlay /> },
  { name: "Profile", path: '/showprofile', icon: <FaUser /> }
];

  return (
    <div className="flex bg-gray-950 text-white min-h-screen">
      {/* Sidebar */}
      <aside className="w-20 md:w-56 bg-gray-900 p-4 flex flex-col gap-6">
        <h1
          className="text-2xl font-bold text-red-500 mb-4 hidden md:block cursor-pointer"
          onClick={() => navigate("/")}
        >
          Playtube
        </h1>

        <nav className="space-y-4">
         {menuitems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-2 py-2 rounded transition ${
                  isActive ? "bg-red-600 text-white" : "text-gray-300 hover:text-red-500 hover:bg-gray-800"
                }`}
              >
                {item.icon}
                <span className="hidden md:inline">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <nav className="bg-gray-900 text-white px-4 py-3 flex items-center justify-between shadow-md">
          {/* Left - Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <FaVideo className="text-red-500 text-2xl" />
            <h1 className="text-2xl font-bold text-red-500">Playtube</h1>
          </div>

          {/* Middle - Search */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex items-center bg-gray-800 rounded-full px-4 py-2 w-1/2 max-w-2xl"
          >
            <input
              type="text"
              placeholder="Search videos..."
              className="bg-transparent text-white outline-none w-full placeholder-gray-400"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">
              <FaSearch className="text-gray-400 ml-2 cursor-pointer hover:text-white" />
            </button>
          </form>

          {/* Right - User */}
          <div className="flex items-center gap-4">
            
            {user ? (
              <div className="relative inline-block text-left">
                <div
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setMenu((prev) => !prev)}
                >
                  <img
                    src={user.PhotoUrl || ""}
                    alt={user.username || "User"}
                    className="w-8 h-8 rounded-full object-cover border-2 border-gray-700"
                  />
                  <span className="hidden sm:block">{user.username}</span>
                  <MdOutlineKeyboardArrowDown />
                </div>

                {menu && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-800 divide-y divide-gray-700 rounded-md shadow-lg z-50">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-white hover:bg-red-600"
                    >
                      Profile
                    </Link>
                    {channel?._id ? (
                      <>
                        <Link
                          to={`/userchannel/${user._id}`}
                          className="block px-4 py-2 text-sm text-white hover:bg-red-600"
                        >
                          View Channel
                        </Link>
                        <Link
                          to={`/editchannel/${channel._id}`}
                          className="block px-4 py-2 text-sm text-white hover:bg-red-600"
                        >
                          Edit Channel
                        </Link>
                      </>
                    ) : (
                      <Link
                        to="/createchannel"
                        className="block px-4 py-2 text-sm text-white hover:bg-red-600"
                      >
                        Create Channel
                      </Link>
                    )}
                    <button
                      onClick={logout}
                      className="w-full text-left block px-4 py-2 text-sm text-white hover:bg-red-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-full"
              >
                <FaUserCircle /> Sign In
              </button>
            )}
          </div>
        </nav>

        {/* Page content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};

export default Navbar;
