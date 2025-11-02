import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useChannelStore } from "../Zustand";

const CreateChannel = () => {
    const [name, setName] = useState("");
    const [desc, setDesc] = useState("");
    const [profileImage, setProfileImage] = useState("");
    const [bannerImage, setBannerImage] = useState("");
    const { setChannel } = useChannelStore(); // destructure the setter
    const Navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const form_data = new FormData();
            form_data.append("name", name);
            form_data.append("desc", desc);
            form_data.append("profileimage", profileImage);
            form_data.append("bannerimage", bannerImage);

            const res = await axios.post("http://localhost:5000/channel_create", form_data, {
                withCredentials: true,
            });

            console.log(res.data);
            const channel_new = res.data.channel || res.data; // depending on backend response

            // ✅ update Zustand store
            setChannel(channel_new);
            Navigate('/');
        } catch (error) {
            console.log(error);
        }
        console.log({ name, desc, profileImage, bannerImage });
        alert("Channel created!");
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-md">
                <h1 className="text-2xl font-bold text-center text-white mb-6">
                    Create Your Channel
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-300 text-sm mb-1">Channel Name</label>
                        <input
                            type="text"
                            value={name}
                            name="name"
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter channel name"
                            className="w-full px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-red-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-300 text-sm mb-1">Description</label>
                        <textarea
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                            name="desc"
                            placeholder="Enter channel description"
                            className="w-full px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-red-500"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-300 mb-1">Profile Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                name="profileimage"
                                onChange={(e) => setProfileImage(e.target.files[0] || null)}
                                className="w-full text-gray-300 bg-gray-800 border border-gray-700 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700"
                            />
                            {profileImage && (
                                <p className="mt-2 text-xs text-gray-400">{profileImage.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm text-gray-300 mb-1">Banner Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                name="bannerimage"
                                onChange={(e) => setBannerImage(e.target.files[0] || null)}
                                className="w-full text-gray-300 bg-gray-800 border border-gray-700 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700"
                            />
                            {bannerImage && (
                                <p className="mt-2 text-xs text-gray-400">{bannerImage.name}</p>
                            )}
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition"
                    >
                        Create Channel
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateChannel;
