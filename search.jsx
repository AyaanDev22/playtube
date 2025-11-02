import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";

const Search = () => {
  const [result, setResult] = useState({ videos: [], channels: [] });
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("query");
const navigate=useNavigate()
  useEffect(() => {
    if (!query) return;

    const fetchSearchResults = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/search?query=${encodeURIComponent(query)}`
        );
        const data = await res.json();
        setResult({
          videos: data.videos || [],
          channels: data.channels || [],
        });
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <div className="min-h-screen w-full bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <IoIosArrowBack className="text-2xl cursor-pointer hover:text-red-500"  onClick={()=>navigate('/')}/>
        <h2 className="text-2xl font-bold">
          Search Results for{" "}
          <span className="text-red-500">"{query}"</span>
        </h2>
      </div>

      {/* Videos Section */}
      <section className="mb-10">
        <h3 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
          Videos
        </h3>

        {result.videos.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {result.videos.map((video) => (
              <Link
                to={`/video/${video._id}`}
                key={video._id}
                className="bg-gray-800 rounded-lg overflow-hidden shadow hover:shadow-lg transition-transform transform hover:scale-105"
              >
                <img
                  src={video.videothumbnail || "https://via.placeholder.com/320x180"}
                  alt={video.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-3">
                  <p className="font-semibold text-white truncate">{video.title}</p>
                  <p className="text-gray-400 text-sm line-clamp-2">{video.desc}</p>
                  <p className="text-gray-500 text-xs mt-1">{video.views || 0} views</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 mt-2">No videos found.</p>
        )}
      </section>

      {/* Channels Section */}
      <section>
        <h3 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
          Channels
        </h3>

        {result.channels.length > 0 ? (
          <div className="flex flex-col gap-4">
            {result.channels.map((channel) => (
              <Link
                to={`/viewchannel/${channel._id}`}
                key={channel._id}
                className="flex items-center gap-4 bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition"
              >
                <img
                  src={channel.profileimage || "https://via.placeholder.com/50"}
                  alt={channel.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-red-500"
                />
                <div>
                  <p className="font-semibold">{channel.name}</p>
                  <p className="text-gray-400 text-sm">
                    {channel.subscribers?.length || 0} subscribers
                  </p>
                  <p className="text-gray-500 text-xs mt-1">{channel.videos?.length || 0} videos</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 mt-2">No channels found.</p>
        )}
      </section>
    </div>
  );
};

export default Search;
