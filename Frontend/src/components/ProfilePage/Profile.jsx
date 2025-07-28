import React, { useState, useEffect } from "react";
import axios from "../api/axios.jsx";
import { Camera, MoreHorizontal, Edit3, User, Mail, Briefcase, GraduationCap, Building, Calendar, Users, Bookmark, Heart, Video, Settings, LogOut } from "lucide-react";
import PostTab from "./PostTab.jsx";
import SavedPostTab from "./SavedPostTab.jsx";
import { format } from 'date-fns';

// A simple modal component for editing profile details
const EditProfileModal = ({ user, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: user.name || '',
        department: user.department || '',
        dob: user.dob ? format(new Date(user.dob), 'yyyy-MM-dd') : '',
        gender: user.gender || '',
        scholarId: user.scholarId || '',
        job: user.job || ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
            <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-white">Edit Profile</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="w-full p-3 bg-gray-700 rounded-md text-white" />
                    <input type="text" name="department" value={formData.department} onChange={handleChange} placeholder="Department" className="w-full p-3 bg-gray-700 rounded-md text-white" />
                    <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-md text-white" />
                    <input type="text" name="gender" value={formData.gender} onChange={handleChange} placeholder="Gender" className="w-full p-3 bg-gray-700 rounded-md text-white" />
                    {user.role === 'STUDENT' && (
                        <input type="text" name="scholarId" value={formData.scholarId} onChange={handleChange} placeholder="Scholar ID" className="w-full p-3 bg-gray-700 rounded-md text-white" />
                    )}
                    {user.role === 'PROFESSOR' && (
                        <input type="text" name="job" value={formData.job} onChange={handleChange} placeholder="Job Title" className="w-full p-3 bg-gray-700 rounded-md text-white" />
                    )}
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-600 rounded-md hover:bg-gray-500">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-500">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const Profile = () => {
  const [activeTab, setActiveTab] = useState("About");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setEditModalOpen] = useState(false);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const { data } = await axios.get("/api/profile/");
        if (data.success) {
          setUser(data.user);
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserProfile();
  }, []);

  const handleImageUpload = async (e, imageType) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    const fieldName = imageType === 'profile' ? 'profileImage' : 'coverImage';
    formData.append(fieldName, file);

    try {
        const endpoint = imageType === 'profile' ? '/api/profile/image' : '/api/profile/cover';
        const { data } = await axios.put(endpoint, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        // Optimistically update UI
        setUser(prevUser => ({...prevUser, [fieldName]: data.url }));
    } catch (error) {
        console.error(`Error uploading ${imageType} image:`, error);
    }
  };
  
  const handleUpdateProfile = async (formData) => {
      try {
          const { data } = await axios.put("/api/profile/", formData);
          if (data.success) {
              setUser(data.user);
              setEditModalOpen(false); // Close modal on success
          }
      } catch (error) {
          console.error("Error updating profile:", error);
      }
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Loading Profile...</div>;
  }

  if (!user) {
    return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Could not load profile.</div>;
  }
  
  const tabs = ["About", "Posts", "Friends", "Saved Posts", "Videos", "More"];

  return (
    <>
      {isEditModalOpen && <EditProfileModal user={user} onClose={() => setEditModalOpen(false)} onSave={handleUpdateProfile} />}
      <div className="min-h-screen bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          {/* Cover and Profile Photo Section */}
          <div className="relative">
            <div className="h-60 md:h-80 w-full bg-gray-800">
              <img src={user.coverImage || 'https://via.placeholder.com/1500x500/1E40AF/FFFFFF?text=+' } className="w-full h-full object-cover" alt="Cover"/>
            </div>
            <label className="absolute bottom-4 right-4 bg-gray-800 bg-opacity-70 hover:bg-opacity-100 px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer transition-all text-sm">
              <Camera size={16} /> Edit cover photo
              <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'cover')} className="hidden"/>
            </label>
            <div className="absolute -bottom-16 left-4 md:left-8">
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-gray-900 overflow-hidden bg-gray-700 flex items-center justify-center">
                  <img src={user.profileImage || 'https://via.placeholder.com/150/4B5563/FFFFFF?text=User'} className="w-full h-full object-cover" alt="Profile"/>
                </div>
                <label className="absolute bottom-2 right-2 bg-gray-700 p-2 rounded-full hover:bg-gray-600 cursor-pointer transition-colors">
                  <Camera size={16} />
                  <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'profile')} className="hidden"/>
                </label>
              </div>
            </div>
          </div>

          {/* User Info and Actions */}
          <div className="pt-20 px-4 pb-4 flex flex-col md:flex-row justify-between items-start">
            <div className="mb-4 md:mb-0">
                <h1 className="text-3xl font-bold">{user.name}</h1>
                <p className="text-gray-400">{user.email}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setEditModalOpen(true)} className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                <Edit3 size={16} /> Edit profile
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 p-2 rounded-lg transition-colors">
                <MoreHorizontal size={20} />
              </button>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="border-b border-gray-700 px-4">
            <div className="flex gap-4 md:gap-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`py-3 px-2 md:px-4 text-sm md:text-base border-b-2 whitespace-nowrap ${ activeTab === tab ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white" }`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-4">
            {activeTab === "About" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 bg-gray-800 p-6 rounded-lg">
                        <h3 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">About</h3>
                        <ul className="space-y-3 text-gray-300">
                            <li className="flex items-center gap-3"><User size={18} /><span>{user.name}</span></li>
                            <li className="flex items-center gap-3"><Mail size={18} /><span>{user.email}</span></li>
                            <li className="flex items-center gap-3"><Building size={18} /><span>{user.department}</span></li>
                            <li className="flex items-center gap-3"><Calendar size={18} /><span>Born on {format(new Date(user.dob), 'MMMM d, yyyy')}</span></li>
                            <li className="flex items-center gap-3"><Users size={18} /><span>Member since {format(new Date(user.createdAt), 'MMMM yyyy')}</span></li>
                            {user.role === 'STUDENT' && <li className="flex items-center gap-3 text-cyan-400"><GraduationCap size={18} /><span>Scholar ID: {user.scholarId}</span></li>}
                            {user.role === 'PROFESSOR' && <li className="flex items-center gap-3 text-purple-400"><Briefcase size={18} /><span>Position: {user.job}</span></li>}
                        </ul>
                    </div>
                     <div className="md:col-span-2 bg-gray-800 p-6 rounded-lg">
                        <h3 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">Activity</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                            <div className="bg-gray-700 p-4 rounded-lg">
                                <p className="text-2xl font-bold text-blue-400">{user._count.posts}</p>
                                <p className="text-gray-400">Posts</p>
                            </div>
                            <div className="bg-gray-700 p-4 rounded-lg">
                                <p className="text-2xl font-bold text-pink-400">{user._count.postLikes}</p>
                                <p className="text-gray-400">Likes</p>
                            </div>
                            <div className="bg-gray-700 p-4 rounded-lg">
                                <p className="text-2xl font-bold text-green-400">{user._count.comments}</p>
                                <p className="text-gray-400">Comments</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {activeTab === "Posts" && <PostTab posts={user.posts} setPosts={(newPosts) => setUser({...user, posts: newPosts})} profilePhoto={user.profileImage} />}
            {activeTab === "Saved Posts" && <SavedPostTab />}
            {/* Placeholders for other tabs */}
            {activeTab === "Friends" && <div className="text-center py-10">Friends feature coming soon.</div>}
            {activeTab === "Videos" && <div className="text-center py-10">Videos feature coming soon.</div>}
            {activeTab === "More" && (
                <div className="bg-gray-800 p-6 rounded-lg max-w-sm">
                    <h3 className="text-xl font-semibold mb-4">More Options</h3>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700 cursor-pointer"><Settings size={18} /> Account Settings</li>
                        <li className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700 cursor-pointer text-red-400"><LogOut size={18} /> Delete Account</li>
                    </ul>
                </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;