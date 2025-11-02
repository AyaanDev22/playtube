import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const VideoEdit = () => {
  const { id } = useParams(); // video id
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [previewVideo, setPreviewVideo] = useState("");
  const [previewThumbnail, setPreviewThumbnail] = useState("");

  // Fetch existing video data
  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/video/${id}`, {
          withCredentials: true,
        });
        const video = res.data.video;
        setTitle(video.title);
        setDescription(video.desc);
        setPreviewVideo(video.videourl);
        setPreviewThumbnail(video.videothumbnail);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch video");
      }
    };
    fetchVideo();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("desc", description);
    if (videoFile) formData.append("videourl", videoFile);
    if (thumbnail) formData.append("videothumbnail", thumbnail);

    try {
      const res = await axios.post(
        `http://localhost:5000/video_edit/${id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      console.log(res.data);
      alert("Video updated!");
      navigate("/"); // redirect after edit
    } catch (err) {
      console.error(err);
      alert("Failed to update video");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4 py-10">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-xl w-full max-w-md text-white">
        <h1 className="text-2xl font-bold mb-6 text-red-500 text-center">
          Edit Video
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-gray-300 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-300 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          {/* Existing Video Preview */}
          {previewVideo && (
            <div className="mb-2">
              <label className="block text-gray-300 mb-1">Current Video</label>
              <video
                src={previewVideo}
                controls
                className="w-full rounded-md"
              ></video>
            </div>
          )}

          {/* Video File */}
          <div>
            <label className="block text-gray-300 mb-1">Change Video</label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideoFile(e.target.files[0] || null)}
              className="w-full text-gray-300 bg-gray-800 border border-gray-700 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700"
            />
            {videoFile && (
              <p className="mt-2 text-xs text-gray-400">{videoFile.name}</p>
            )}
          </div>

          {/* Existing Thumbnail Preview */}
          {previewThumbnail && (
            <div className="mb-2">
              <label className="block text-gray-300 mb-1">Current Thumbnail</label>
              <img
                src={previewThumbnail}
                alt="Thumbnail"
                className="w-full h-32 object-cover rounded-md"
              />
            </div>
          )}

          {/* Thumbnail */}
          <div>
            <label className="block text-gray-300 mb-1">Change Thumbnail</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setThumbnail(e.target.files[0] || null)}
              className="w-full text-gray-300 bg-gray-800 border border-gray-700 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700"
            />
            {thumbnail && (
              <p className="mt-2 text-xs text-gray-400">{thumbnail.name}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition"
          >
            Update Video
          </button>
        </form>
      </div>
    </div>
  );
};

export default VideoEdit;
