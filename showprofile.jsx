import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import { useAuthStore } from "../Zustand";

const ShowProfile = () => {
  const { user, profile } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    profile(); // fetch user profile on mount
  }, [profile]);

  if (!user) {
    return (
      <Navbar>
        <div className="flex justify-center items-center h-[70vh]">
          <p className="text-gray-400 text-lg animate-pulse">Loading profile...</p>
        </div>
      </Navbar>
    );
  }

  return (
    <Navbar>
      <div className="flex justify-center items-start py-10 px-4 min-h-[70vh]">
        <div className="bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md text-white">
          <h1 className="text-3xl font-bold mb-6 text-red-500 text-center">
            Your Profile
          </h1>

          {/* Profile Info */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-32 h-32">
              <img
                src={user.PhotoUrl || "https://via.placeholder.com/150?text=User"}
                alt={user.username || "User"}
                className="w-32 h-32 rounded-full object-cover border-4 border-red-500 shadow-lg"
              />
            </div>
            <h2 className="text-2xl font-semibold">{user.username}</h2>
            <p className="text-gray-400">{user.email}</p>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={() => navigate(`/editprofile/${user._id}`)}
              className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition duration-200"
            >
              Edit Profile
            </button>
            <button
              onClick={() => navigate(`/userchannel/${user._id}`)}
              className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-semibold transition duration-200"
            >
              My Channel
            </button>
          </div>
        </div>
      </div>
    </Navbar>
  );
};

export default ShowProfile;
