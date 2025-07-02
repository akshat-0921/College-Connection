import React, { useState } from 'react';
import {
  Camera,
  MoreHorizontal,
  Edit3,
  Filter,
  Settings,
} from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('Posts');
  const [coverPhoto, setCoverPhoto] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);

  const tabs = ['Posts', 'About', 'Friends', 'Photos', 'Videos', 'Registrations', 'More'];

  const handleCoverUpload = (e) => {
    const file = e.target.files[0];
    if (file) setCoverPhoto(URL.createObjectURL(file));
  };

  const handleProfileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setProfilePhoto(URL.createObjectURL(file));
  };

  return (
    <div className="min-h-screen bg-[#18191A] text-white overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Cover Photo Section */}
        <div className="relative w-full">
          <div className="h-80 w-full">
            {coverPhoto ? (
              <img
                src={coverPhoto}
                alt="Cover"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-r from-blue-600 via-purple-600 to-purple-800"></div>
            )}
          </div>
          <label className="absolute bottom-4 right-4 bg-[#242526] hover:bg-[#3A3B3C] px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer transition-all">
            <Camera size={16} />
            Add cover photo
            <input type="file" accept="image/*" onChange={handleCoverUpload} className="hidden" />
          </label>

          {/* Profile Picture */}
          <div className="absolute -bottom-16 left-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-[#18191A] overflow-hidden bg-gray-300">
                <img
                  src={profilePhoto || '/api/placeholder/128/128'}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <label className="absolute bottom-2 right-2 bg-gray-700 p-2 rounded-full hover:bg-gray-600 cursor-pointer transition-colors">
                <Camera size={16} />
                <input type="file" accept="image/*" onChange={handleProfileUpload} className="hidden" />
              </label>
            </div>
          </div>
        </div>

        {/* Profile Info Section */}
        <div className="pt-20 px-4 pb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-1">Abhay Das</h1>
            </div>
            <div className="flex gap-3">
              <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                <Edit3 size={16} />
                Edit profile
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-700 px-4">
          <div className="flex gap-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-1 border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-500'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex gap-6 px-4 py-10">
          {/* Left Sidebar - Intro */}
          <div className="w-80">
            <div className="bg-[#242526] rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Intro</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Studies B. Tech (Electronics and Communication Engineering) at NIT Silchar 2022–present.
              </p>

              <div className="space-y-3">
                <button className="w-full bg-[#3A3B3C] hover:bg-[#4E4F50] py-3 rounded-lg transition-colors">
                  Edit details
                </button>
                <button className="w-full bg-[#3A3B3C] hover:bg-[#4E4F50] py-3 rounded-lg transition-colors">
                  Edit bio
                </button>
                <button className="w-full bg-[#3A3B3C] hover:bg-[#4E4F50] py-3 rounded-lg transition-colors">
                  Add featured
                </button>
              </div>
            </div>
          </div>

          {/* Right Content - Posts */}
          <div className="flex-1">
            <div className="bg-[#242526] rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Posts</h2>
                <div className="flex gap-2">
                  <button className="bg-[#3A3B3C] hover:bg-[#4E4F50] px-3 py-2 rounded-lg flex items-center gap-2 transition-colors">
                    <Filter size={16} />
                    Filters
                  </button>
                  <button className="bg-[#3A3B3C] hover:bg-[#4E4F50] px-3 py-2 rounded-lg flex items-center gap-2 transition-colors">
                    <Settings size={16} />
                    Manage posts
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="flex items-center gap-3 p-4 bg-[#3A3B3C] rounded-lg">
                <div className="flex-1">
                  <p className="text-white">
                    <span className="font-semibold">Abhay Das</span>
                    <span className="text-gray-400 ml-2">updated his profile picture.</span>
                  </p>
                </div>
                <button className="text-gray-400 hover:text-white">
                  <MoreHorizontal size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;