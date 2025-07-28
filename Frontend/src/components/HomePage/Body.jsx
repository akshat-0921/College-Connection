import React, { useState, useEffect, useRef } from "react";
import { FiChevronUp } from "react-icons/fi";
import axios from "../api/axios";
import Post from "./Post";
import { useNavigate } from "react-router-dom";

const Body = ({ searchResults = [] }) => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const filterOptions = ["All", "Students", "Professors"];

  // ✅ Search Filters State
  const [roleFilter, setRoleFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [jobFilter, setJobFilter] = useState("");

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await axios.get("/auth/user/current");
        const userId = res.data?.user?.id;
        if (userId) {
          setCurrentUserId(userId);
          localStorage.setItem("userId", userId);
        }
      } catch (err) {
        const fallbackId = localStorage.getItem("userId");
        if (fallbackId) setCurrentUserId(fallbackId);
      }
    };
    fetchCurrentUser();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`/auth/posts/filter?filter=${selectedFilter}`);
      setPosts(res.data.posts);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [selectedFilter]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleFilterSelect = (option) => {
    setSelectedFilter(option);
    setFilterOpen(false);
  };

  const formatTimeAgo = (timestamp) => {
    const diff = (Date.now() - new Date(timestamp).getTime()) / 1000;
    if (diff < 60) return `${Math.floor(diff)}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="bg-[#0f172a] min-h-screen text-white px-12 py-6">
      <div className="w-full flex flex-col lg:flex-row gap-8">
        {/* Left Section */}
        <div className="w-full lg:flex-1">
          {/* ✅ Search Results Block with Filters */}
          {searchResults.length > 0 ? (
            <div className="mt-6 bg-[#1e293b] p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-4">Search Results</h2>

              {/* Filters */}
              <div className="flex flex-wrap gap-4 mb-4">
                {/* Role Filter */}
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="bg-[#334155] px-4 py-2 rounded"
                >
                  <option value="">All Roles</option>
                  <option value="STUDENT">Student</option>
                  <option value="PROFESSOR">Professor</option>
                  <option value="ADMIN">Admin</option>
                </select>

                {/* Department Filter */}
                <input
                  type="text"
                  placeholder="Department"
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="bg-[#334155] px-4 py-2 rounded"
                />

                {/* Gender Filter */}
                <select
                  value={genderFilter}
                  onChange={(e) => setGenderFilter(e.target.value)}
                  className="bg-[#334155] px-4 py-2 rounded"
                >
                  <option value="">All Genders</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>

                {/* Job Filter */}
                <input
                  type="text"
                  placeholder="Job"
                  value={jobFilter}
                  onChange={(e) => setJobFilter(e.target.value)}
                  className="bg-[#334155] px-4 py-2 rounded"
                />
              </div>

              {/* Filtered Search Results */}
              {searchResults
                .filter((user) => {
                  if (roleFilter && user.role !== roleFilter) return false;
                  if (departmentFilter && !user.department?.toLowerCase().includes(departmentFilter.toLowerCase())) return false;
                  if (genderFilter && user.gender !== genderFilter) return false;
                  if (jobFilter && !user.job?.toLowerCase().includes(jobFilter.toLowerCase())) return false;
                  return true;
                })
                .map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-4 py-3 border-b border-gray-700 cursor-pointer"
                    onClick={() => navigate(`/user/${user.id}`)}
                  >
                    <img
                      src={`https://i.pravatar.cc/40?u=${user.id}`}
                      className="w-10 h-10 rounded-full"
                      alt="avatar"
                    />
                    <div>
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.department}</p>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <>
              {/* Stories */}
              <div className="bg-[#1e293b] p-4 rounded-lg mb-6 flex overflow-x-auto gap-6">
                {[
                  "Your story",
                  "john_doe",
                  "jane_smith",
                  "travel_blog",
                  "food_lover",
                  "tech_news",
                  "art_gallery",
                ].map((user, idx) => (
                  <div key={idx} className="flex flex-col items-center text-xs">
                    <img
                      src={`https://randomuser.me/api/portraits/${
                        idx % 2 === 0 ? "men" : "women"
                      }/${20 + idx}.jpg`}
                      className="w-14 h-14 rounded-full border-2 border-pink-500 p-1"
                      alt="story"
                    />
                    <span className="mt-1">{user}</span>
                  </div>
                ))}
              </div>

              {/* Filter Dropdown for Posts */}
              <div className="flex justify-end mb-4">
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setFilterOpen(!filterOpen)}
                    className="bg-[#1e293b] text-white px-4 py-2 rounded-md border border-gray-600 flex items-center gap-2"
                  >
                    Filter: {selectedFilter}
                    <FiChevronUp
                      className={`${
                        filterOpen ? "rotate-0" : "rotate-180"
                      } transition-transform duration-200`}
                    />
                  </button>
                  {filterOpen && (
                    <div className="absolute right-0 top-full mt-1 bg-[#1e293b] border border-gray-600 rounded-md shadow-lg z-10 min-w-[140px]">
                      {filterOptions.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleFilterSelect(option)}
                          className={`block w-full text-left px-4 py-3 text-white hover:bg-[#334155] first:rounded-t-md last:rounded-b-md ${
                            selectedFilter === option ? "bg-[#334155]" : ""
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Loading */}
              {loading && (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                  <p className="mt-2 text-gray-400">Loading posts...</p>
                </div>
              )}

              {/* Posts */}
              {!loading &&
                posts.map((post) => (
                  <Post
                    key={post.id}
                    post={post}
                    formatTimeAgo={formatTimeAgo}
                    currentUserId={currentUserId}
                    refreshPosts={fetchPosts}
                  />
                ))}

              {/* No posts */}
              {!loading && posts.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-400">
                    No posts found for the selected filter.
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              className="w-12 h-12 rounded-full"
              alt="profile"
            />
            <div>
              <p className="font-semibold">your_username</p>
              <p className="text-sm text-gray-400">Your Name</p>
            </div>
          </div>

          <div className="bg-[#1e293b] p-4 rounded-lg">
            <div className="flex justify-between items-center mb-3">
              <p className="font-semibold text-lg">Latest Notices</p>
              <p className="text-sm text-gray-400 cursor-pointer">See All</p>
            </div>
            <div className="text-sm space-y-3">
              {[
                {
                  name: "john_doe",
                  img: "https://randomuser.me/api/portraits/men/31.jpg",
                  msg: "liked your photo",
                  time: "2m",
                },
                {
                  name: "jane_smith",
                  img: "",
                  msg: "started following you",
                  time: "5m",
                },
                {
                  name: "travel_blog",
                  img: "https://randomuser.me/api/portraits/men/51.jpg",
                  msg: "commented on your post",
                  time: "1h",
                },
                {
                  name: "photo_junkie",
                  img: "https://randomuser.me/api/portraits/women/29.jpg",
                  msg: "liked your story",
                  time: "3h",
                },
                {
                  name: "tech_guru",
                  img: "https://randomuser.me/api/portraits/women/24.jpg",
                  msg: "shared your reel",
                  time: "8h",
                },
              ].map((note, i) => (
                <div key={i} className="flex items-start gap-3">
                  {note.img ? (
                    <img
                      src={note.img}
                      className="w-8 h-8 rounded-full"
                      alt=""
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-semibold">
                      {note.name[0].toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p>
                      <span className="font-semibold">{note.name} </span>
                      {note.msg}
                    </p>
                    <span className="text-xs text-gray-400">{note.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
