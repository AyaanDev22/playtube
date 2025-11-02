import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { UseVideoStore } from '../Zustand';
import SubscriberCount from '../Components/SubscriberCount';

const ViewChannel = () => {
  const { id } = useParams();
  const [channel, setChannel] = useState(null);
  const { videos, video_channel } = UseVideoStore(); // Zustand store

  // Fetch channel info
  useEffect(() => {
    const fetchChannel = async () => {
      try {
        const res = await fetch(`http://localhost:5000/channelview/${id}`, {
          credentials: 'include',
        });
        const data = await res.json();
        setChannel(data.channel);
      } catch (error) {
        console.log(error);
      }
    };
    fetchChannel();
  }, [id]);

  // Fetch videos for this channel
  useEffect(() => {
    if (!channel?._id) return;
    video_channel(channel._id); // fetch videos and store in Zustand
  }, [channel, video_channel]);

  if (!channel) return <div className="text-white">Loading...</div>;

  return (
    <div className="bg-gray-950 min-h-screen text-white">
      {/* Channel Banner */}
      <div
        className="h-56 w-full bg-gray-800 bg-cover bg-center"
        style={{ backgroundImage: `url(${channel.bannerimage || ''})` }}
      />

      {/* Channel Info */}
      <div className="max-w-5xl mx-auto px-4 mt-6 flex flex-col md:flex-row items-center gap-6">
        <img
          src={channel.profileimage || ''}
          alt={channel.name}
          className="w-32 h-32 md:w-36 md:h-36 rounded-full border-4 border-red-500 object-cover"
        />
        <div className="flex-1 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{channel.name}</h1>
            <p className="text-gray-500 mt-2">{channel.desc}</p>
          </div>

          {/* Fixed Subscriber Count */}
{/* Fixed Subscriber Count */}
<div className="mt-2 md:mt-0">
  <SubscriberCount channelId={channel._id} />
</div>

        </div>
      </div>

      {/* Videos */}
      <div className="max-w-4xl mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {(videos || []).map((video) => (
          <Link
            to={`/video/${video._id}`}
            key={video._id}
            className="bg-gray-800 p-2 rounded hover:bg-gray-700 transition"
          >
            <img
              src={video.videothumbnail || ''}
              alt={video.title}
              className="w-full h-40 object-cover rounded"
            />
            <h2 className="mt-2 font-medium">{video.title}</h2>
            <p className="text-[12px] text-gray-400">{video.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ViewChannel;
