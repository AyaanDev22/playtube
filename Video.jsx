import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import SubscriberCount from "../Components/SubscriberCount";

const VideoPlayer = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch main video by ID
  useEffect(() => {
    const fetchVideoData = async () => {
      try {
        const res = await fetch(`http://localhost:5000/video/${id}`, {
          credentials: "include",
        });
        const data = await res.json();
        setVideo(Array.isArray(data.video) ? data.video[0] : data.video);
      } catch (err) {
        console.error("Error fetching video:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchVideoData();
  }, [id]);

  // ✅ Fetch recommended videos
  useEffect(() => {
    const fetchRecommended = async () => {
      try {
        const res = await fetch(`http://localhost:5000/videos`, {
          credentials: "include",
        });
        const data = await res.json();
        const allVideos = Array.isArray(data.video) ? data.video : [];
        const filtered = allVideos.filter((v) => v._id !== id);
        setRecommended(filtered.slice(0, 5));
      } catch (err) {
        console.error("Error fetching recommended videos:", err);
        setRecommended([]);
      }
    };
    fetchRecommended();
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-400">
        Loading...
      </div>
    );

  if (!video)
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-400">
        Video not found.
      </div>
    );

  return (
    <div className="max-w-full mx-auto p-4 bg-gray-900 min-h-screen text-white flex flex-col md:flex-row gap-6">
      {/* Main Video */}
      <div className="flex-1">
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
          <video
            src={video.videourl}
            controls
            autoPlay
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-4">
          <h1 className="text-xl font-semibold">{video.title}</h1>

          {/* Channel Info */}
          <div className="flex items-center justify-between mt-6 border-b border-gray-800 pb-4">
            {/* 🔹 Left: Channel Profile + Name + Subscriber Count */}
            <div className="flex items-center gap-4">
              <Link to={`/viewchannel/${video.channel._id}`}>
                <img
                  src={
                    video.channel?.profileimage ||
                    "https://via.placeholder.com/100"
                  }
                  alt={video.channel?.name || "Channel"}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-red-600 object-cover"
                />

              </Link>
              <div>
                <h3 className="text-lg font-semibold text-gray-100">
                  {video.channel?.name || "Unknown Channel"}
                </h3>

                {/* ✅ Subscriber Count */}

              </div>
            </div>

            {/* 🔹 Right: Subscribe Button */}
            {video.channel?._id && (
              <SubscriberCount channelId={video.channel._id} />
            )}
          </div>

          <p className="text-sm text-gray-300 leading-relaxed mt-5">
            {video.desc || "No description available."}
          </p>
        </div>
      </div>

      {/* Recommended Videos */}
      <div className="w-full md:w-72 flex flex-col">
        <h2 className="text-lg font-semibold mb-4">Recommended</h2>
        <div className="flex flex-col gap-4">
          {recommended.length === 0 ? (
            <p className="text-gray-400 text-sm">No recommended videos</p>
          ) : (
            recommended.map((rec) => (
              <Link
                to={`/video/${rec._id}`}
                key={rec._id}
                className="flex gap-3 hover:bg-gray-800 p-2 rounded-lg transition"
              >
                <img
                  src={rec.videothumbnail || "https://via.placeholder.com/80"}
                  alt={rec.title}
                  className="w-24 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold">{rec.title}</p>
                  <p className="text-xs text-gray-400">
                    {rec.channel?.name || "Unknown Channel"}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
