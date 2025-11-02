import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore, useSubscriptionStore } from "../Zustand";

const SubscriberCount = ({ channelId }) => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { subscription, fetchSubscription, updateSubscription } = useSubscriptionStore();
  const [subscriberCount, setSubscriberCount] = useState(0);

  // Fetch user's subscriptions
  useEffect(() => {
    if (!user) return;
    fetchSubscription();
  }, [user, fetchSubscription]);

  // Fetch channel's subscriber count by channelId
  useEffect(() => {
    if (!channelId) return;

    const loadChannelCount = async () => {
      try {
        const res = await fetch(`http://localhost:5000/channelview/${channelId}`, {
          credentials: "include",
        });
        if (!res.ok) return console.log("Channel not found");

        const data = await res.json();
        setSubscriberCount(data.channel?.count || 0);
      } catch (err) {
        console.log(err);
      }
    };

    loadChannelCount();
  }, [channelId]);

  // Check if current user is subscribed
  const subscribed = !!subscription?.some((id) => id.toString() === channelId?.toString());

  // Subscribe / unsubscribe handler
  const handleSubscription = async () => {
    if (!user) return navigate("/login");
    if (!channelId) return;

    const updatedCount = await updateSubscription(channelId);
    if (updatedCount !== null) setSubscriberCount(updatedCount);
  };

  return (
    <div className="flex items-center gap-3 mt-1">
      <span className="text-sm text-gray-400">
        {subscriberCount.toLocaleString()} subscribers
      </span>
      <button
        onClick={handleSubscription}
        className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 shadow-sm ${
          subscribed
            ? "bg-gray-700 hover:bg-gray-600 text-gray-200"
            : "bg-red-600 hover:bg-red-500 text-white"
        }`}
      >
        {subscribed ? "Subscribed" : "Subscribe"}
      </button>
    </div>
  );
};

export default SubscriberCount;
