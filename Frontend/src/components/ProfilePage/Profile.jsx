
import React, { useState, useEffect } from "react";
import axios from "../api/axios.jsx";
import {
  Camera,
  MoreHorizontal,
  Edit3,
} from "lucide-react";
import PostTab from "./PostTab.jsx";
import SavedPostTab from "./SavedPostTab.jsx";


const Profile = () => {
  const [activeTab, setActiveTab] = useState("Posts");
  const [coverPhoto, setCoverPhoto] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchMyPosts = async () => {
      try {
        const res = await axios.get("/auth/posts/mine");
        if (res.data.success) {
          setPosts(res.data.posts);
        }
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };
    fetchMyPosts();
  }, []);

  const handleCoverUpload = (e) => {
    const file = e.target.files[0];
    if (file) setCoverPhoto(URL.createObjectURL(file));
  };

  const handleProfileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setProfilePhoto(URL.createObjectURL(file));
  };

  const tabs = [
    "About",
    "Posts",
    "Friends",
    "Saved Posts",
    "Videos",
    "Registrations",
    "More",
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className="relative w-full">
          <div className="h-80 w-full">
            {coverPhoto ? (
              <img src={coverPhoto} className="w-full h-full object-cover" />
            ) : (
              <div className="h-full w-full bg-gradient-to-r from-blue-600 via-purple-600 to-purple-800"></div>
            )}
          </div>
          <label className="absolute bottom-4 right-4 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer transition-all">
            <Camera size={16} /> Add cover photo
            <input
              type="file"
              accept="image/*"
              onChange={handleCoverUpload}
              className="hidden"
            />
          </label>
          <div className="absolute -bottom-16 left-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-gray-900 overflow-hidden bg-gray-300">
                <img
                  src={profilePhoto || "/api/placeholder/128/128"}
                  className="w-full h-full object-cover"
                />
              </div>
              <label className="absolute bottom-2 right-2 bg-gray-700 p-2 rounded-full hover:bg-gray-600 cursor-pointer transition-colors">
                <Camera size={16} />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="pt-20 px-4 pb-6">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold mb-1">Abhay Das</h1>
            <div className="flex gap-3">
              <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                <Edit3 size={16} /> Edit profile
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-b border-gray-700 px-4">
          <div className="flex gap-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-1 border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-blue-500 text-blue-500"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "Posts" && (
          <PostTab
            posts={posts}
            setPosts={setPosts}
            profilePhoto={profilePhoto}
          />
        )}

        {activeTab === "Saved Posts" && <SavedPostTab />}
      </div>
    </div>
  );
};

export default Profile;
