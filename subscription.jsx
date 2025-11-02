import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuthStore } from "../Zustand";
import { useParams } from "react-router-dom";
import Navbar from "../Components/Navbar";

const ChannelSubscription = () => {
  const { user } = useAuthStore();
  const { channelId } = useParams();
  const [channel, setChannel] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?._id) return;

    const fetchSubscriptionStatus = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/UserSubscription/${channelId}`,
          { withCredentials: true }
        );
        setChannel(res.data.channel);
        setIsSubscribed(res.data.isSubscribed);
      } catch (err) {
        console.error("Failed to fetch subscription status:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptionStatus();
  }, [user, channelId]);

  return (
    <Navbar>
      {loading ? (
        <div className="flex justify-center items-center h-[70vh]">
          <p className="text-gray-400 text-lg animate-pulse">Loading...</p>
        </div>
      ) : !channel ? (
        <div className="flex justify-center items-center h-[70vh]">
          <p className="text-gray-400 text-lg">Channel not found.</p>
        </div>
      ) : (
        <div className="p-6 flex flex-col items-center bg-gray-800 rounded-md max-w-2xl mx-auto mt-6">
          <img
            src={channel.profileimage || "https://via.placeholder.com/80"}
            alt={channel.name}
            className="w-20 h-20 rounded-full mb-4"
          />
          <h2 className="text-xl font-semibold mb-1">{channel.name}</h2>
          <p className="text-gray-400 text-center mb-2">{channel.desc}</p>
          <p className="text-gray-400 text-sm mb-1">{channel.subscriberCount} subscribers</p>
          <p className={`text-sm ${isSubscribed ? "text-green-400" : "text-red-400"}`}>
            {isSubscribed ? "You are subscribed" : "You are not subscribed"}
          </p>
        </div>
      )}
    </Navbar>
  );
};

export default ChannelSubscription;
