import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";

const Videocreate = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!videoFile) {
      alert("Please select a video file");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("desc", description);
    formData.append("videourl", videoFile);
    if (thumbnail) formData.append("videothumbnail", thumbnail);

    try {
      const res = await axios.post(
        "http://localhost:5000/video_create",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      console.log(res.data);
      alert("Video uploaded!");
      navigate("/"); // redirect after upload
    } catch (err) {
      console.error(err);
      alert("Failed to upload video");
    }
  };

  return (
    <Navbar>
      <div className="flex justify-center items-start min-h-[70vh] py-10 px-4">
        <div className="bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md text-white">
          <h1 className="text-2xl font-bold mb-6 text-red-500 text-center">
            Upload Video
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-gray-300 mb-1">Title</label>
              <input
                type="text"
                value={title}
                name="title"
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
                name="desc"
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>

            {/* Video File */}
            <div>
              <label className="block text-gray-300 mb-1">Video File</label>
              <input
                type="file"
                accept="video/*"
                name="videourl"
                onChange={(e) => setVideoFile(e.target.files[0] || null)}
                className="w-full text-gray-300 bg-gray-800 border border-gray-700 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700"
                required
              />
              {videoFile && (
                <p className="mt-2 text-xs text-gray-400">{videoFile.name}</p>
              )}
            </div>

            {/* Thumbnail */}
            <div>
              <label className="block text-gray-300 mb-1">Thumbnail</label>
              <input
                type="file"
                accept="image/*"
                name="videothumbnail"
                onChange={(e) => setThumbnail(e.target.files[0] || null)}
                className="w-full text-gray-300 bg-gray-800 border border-gray-700 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700"
              />
              {thumbnail && (
                <p className="mt-2 text-xs text-gray-400">{thumbnail.name}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition duration-200"
            >
              Upload Video
            </button>
          </form>
        </div>
      </div>
    </Navbar>
  );
};

export default Videocreate;
