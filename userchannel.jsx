import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useChannelStore, useSubscriptionStore, UseVideoStore } from "../Zustand";
import { useAuthStore } from "../Zustand";
import { HiDotsVertical } from "react-icons/hi";

const UserChannel = () => {
  const { UserId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const { channel, fetchChannel, loading, error } = useChannelStore();
  const { subscription, fetchSubscription } = useSubscriptionStore();
  const { videos, video_channel } = UseVideoStore();

  const [subscriberCount, setSubscriberCount] = useState(channel?.count || 0);
  const [menuOpen, setMenuOpen] = useState({}); // for video menus
  const [profileMenu, setProfileMenu] = useState(false); // for profile section

  useEffect(() => {
    if (!user) return;
    const loadData = async () => {
      await Promise.all([fetchSubscription(), fetchChannel(UserId)]);
    };
    loadData();
  }, [user, UserId, fetchSubscription, fetchChannel]);

  useEffect(() => {
    if (channel) setSubscriberCount(channel.count || 0);
  }, [channel]);

  useEffect(() => {
    if (channel?._id) video_channel(channel._id);
  }, [channel, video_channel]);

  const handleCreateChannel = () => navigate("/createchannel");

  const handleDeleteVideo = async (videoId) => {
    if (!window.confirm("Are you sure you want to delete this video?")) return;
    try {
      const res = await fetch(`http://localhost:5000/video/${videoId}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        alert("Video deleted successfully!");
        video_channel(channel._id); // refresh videos
      } else {
        alert(data.message || "Failed to delete video");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while deleting the video");
    }
  };

  const toggleVideoMenu = (videoId) => {
    setMenuOpen((prev) => ({ ...prev, [videoId]: !prev[videoId] }));
  };

  if (loading)
    return <div className="text-white p-6 text-center text-lg">Loading...</div>;

  if (error && error !== "Channel does not exist")
    return <div className="text-red-500 p-6 text-center text-lg">Error: {error}</div>;

  if (!channel)
    return (
      <div className="text-white p-6 text-center text-lg bg-black">
        Channel not found.
        {user?._id === UserId && (
          <button
            onClick={handleCreateChannel}
            className="mt-4 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-md font-semibold"
          >
            Create Your Channel
          </button>
        )}
      </div>
    );

  return (
    <div className="bg-gray-950 min-h-screen text-white">
      {/* Banner */}
      <div
        className="h-56 w-full bg-gray-800 bg-cover bg-center"
        style={{ backgroundImage: `url(${channel.bannerimage || ""})` }}
      ></div>

      {/* Profile Section */}
      <div className="max-w-5xl mx-auto px-4 mt-6 flex flex-col md:flex-row items-center gap-6 relative">
        {/* Profile Image */}
        <img
          src={channel.profileimage || ""}
          alt={channel.name || "Profile"}
          className="w-32 h-32 md:w-36 md:h-36 rounded-full border-4 border-red-500 object-cover shadow-lg"
        />

        {/* Name, Subscribers, Description */}
        <div className="flex-1 relative">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">{channel.name}</h1>
              <p className="text-gray-400 mt-1">{subscriberCount} subscribers</p>
            </div>

            {/* Profile Menu Button */}
            {user?._id === UserId && (
              <div className="relative">
                <button
                  className="inline-flex items-center justify-center px-2 py-2 text-sm font-medium text-white bg-gray-800 rounded-md hover:bg-gray-700 focus:outline-none ml-4"
                  onClick={() => setProfileMenu(!profileMenu)}
                >
                  <HiDotsVertical />
                </button>

                {profileMenu && (
                  <div className="absolute right-0 mt-2 w-40 bg-gray-800 divide-y divide-gray-700 rounded-md shadow-lg z-10">
                    <Link
                      to="/videocreate"
                      className="block px-4 py-2 text-sm text-white hover:bg-red-600 rounded-md"
                      onClick={() => setProfileMenu(false)}
                    >
                      Create Video
                    </Link>
                    <Link
                      to="/channeledit"
                      className="block px-4 py-2 text-sm text-white hover:bg-red-600 rounded-md"
                      onClick={() => setProfileMenu(false)}
                    >
                      Edit Channel
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Channel Description */}
          <p className="text-gray-500 mt-2">{channel.desc}</p>
        </div>
      </div>

      {/* Videos */}
      <div className="max-w-6xl mx-auto px-4 mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {(videos || []).map((video) => (
          <div
            key={video._id}
            className="relative bg-gray-900 rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300"
          >
            <Link to={`/video/${video._id}`}>
              <img
                src={video.videothumbnail || ""}
                alt={video.title}
                className="w-full h-48 md:h-40 lg:h-44 object-cover"
              />
              <div className="p-2">
                <h2 className="text-sm md:text-base font-semibold text-white truncate">
                  {video.title}
                </h2>
                <p className="text-xs md:text-sm text-gray-400 mt-1 line-clamp-2">
                  {video.desc}
                </p>
              </div>
            </Link>

            {/* Edit/Delete menu for each video */}
            {user?._id === UserId && (
              <div className="absolute top-2 right-2">
                <button
                  className="inline-flex justify-center px-2 py-2 text-sm font-medium text-white bg-gray-800 rounded-md hover:bg-gray-700 focus:outline-none"
                  onClick={() => toggleVideoMenu(video._id)}
                >
                  <HiDotsVertical />
                </button>

                {menuOpen[video._id] && (
                  <div className="absolute right-0 mt-2 w-36 bg-gray-800 divide-y divide-gray-700 rounded-md shadow-lg z-10">
                    <Link
                      to={`/videoedit/${video._id}`}
                      className="block px-4 py-2 text-sm text-white hover:bg-red-600 rounded-md"
                      onClick={() => toggleVideoMenu(video._id)}
                    >
                      Edit
                    </Link>
                    <button
                      className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-red-600 rounded-md"
                      onClick={() => {
                        handleDeleteVideo(video._id);
                        toggleVideoMenu(video._id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserChannel;
