import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import { useAuthStore, useChannelStore } from "../Zustand";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch videos from backend
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch("http://localhost:5000/videos", {
          credentials: "include",
        });
        const data = await res.json();
        setVideos(Array.isArray(data) ? data : data.video || []);
      } catch (error) {
        console.error("Error fetching videos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  return (
    <Navbar>
      {loading ? (
        <div className="flex justify-center items-center h-[70vh]">
          <p className="text-gray-400 text-lg animate-pulse">
            Loading videos...
          </p>
        </div>
      ) : videos.length === 0 ? (
        <div className="flex justify-center items-center h-[70vh]">
          <p className="text-gray-400 text-lg">No videos available.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map(video => (
            <Link
              key={video._id}
              to={`/video/${video._id}`}
              className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20 transition-all duration-300 cursor-pointer"
            >
              <div className="relative">
                <img
                  src={video?.videothumbnail}
                  alt={video?.title}
                  className="w-full h-44 object-cover"
                />
              </div>
              <div className="p-3 flex gap-3">
                <img
                  className="w-10 h-10 rounded-full object-cover border border-gray-700"
                  src={video.channel?.profileimage || "https://via.placeholder.com/40"}
                  alt={video.channel?.name || "Channel"}
                />
                <div>
                  <h3 className="text-sm font-semibold line-clamp-2">
                    {video?.title}
                  </h3>
                  <p className="text-gray-400 text-xs mt-1">
                    {video.channel?.name || "Unknown Channel"}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Navbar>
  );
};

export default Home;
