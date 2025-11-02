import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../Zustand";
import Navbar from "../Components/Navbar";

const Profile = () => {
  const { user, profile } = useAuthStore();
  
  useEffect(() => {
    profile()
  }, [profile])

  const navigate = useNavigate()
  return (
    <>

    <div className="min-h-screen bg-gray-950 flex justify-center items-start py-10">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md text-white">
        <h1 className="text-3xl font-bold mb-6 text-red-500 text-center">
          Your Profile
        </h1>

        <div className="flex flex-col items-center gap-4">
          {/* Profile Picture */}
          <img
            src={user?.PhotoUrl || "https://via.placeholder.com/150?text=User"}
            alt={user?.username || "User"}
            className="w-32 h-32 rounded-full object-cover border-4 border-red-500"
          />

          {/* Username */}
          <h2 className="text-xl font-semibold">{user?.username}</h2>

          {/* Email */}
          <p className="text-gray-400">{user?.email}</p>
        </div>

        {/* Additional Info / Actions */}
        <div className="mt-6 flex flex-col gap-3">
          <button onClick={()=>navigate(`/editprofile/${user._id}`)} className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg font-semibold transition">
            Edit Profile
          </button>
          <button onClick={() => navigate(`/userchannel/${user._id}`)} className="w-full bg-gray-700 hover:bg-gray-600 py-2 rounded-lg font-semibold transition">
            My Channel
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default Profile;
