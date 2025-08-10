import React, { useState, useEffect } from "react";
import axios from "../api/axios";
import Post from "./Post";
import { useNavigate } from "react-router-dom";

const Body = ({ searchResults = [] }) => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [currentUser, setCurrentUser] = useState({});
  const navigate = useNavigate();

  const filterOptions = ["All", "Students", "Professors"];

  const [roleFilter, setRoleFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [jobFilter, setJobFilter] = useState("");

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await axios.get("/auth/user/current");
        const user = res.data?.user;
        if (user) {
          setCurrentUserId(user.id);
          setCurrentUser(user);
          localStorage.setItem("userId", user.id);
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

  const handleTabClick = (option) => {
    setSelectedFilter(option);
  };

  const formatTimeAgo = (timestamp) => {
    const diff = (Date.now() - new Date(timestamp).getTime()) / 1000;
    if (diff < 60) return `${Math.floor(diff)}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="bg-[#0f172a] min-h-screen text-white px-6 py-6">
      <div className="flex flex-col lg:flex-row gap-8 max-w-[1400px] mx-auto">

        {/* LEFT SIDEBAR */}
        {/* LEFT SIDEBAR */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <div className="bg-[#1e293b] p-4 rounded-lg border border-gray-700">
            <div className="flex items-center gap-3">
              <img
                src={currentUser.profilePic || "https://randomuser.me/api/portraits/men/44.jpg"}
                alt="profile"
                className="w-12 h-12 rounded-full object-cover"
              />
              <p className="font-semibold">{currentUser.name || "Your Name"}</p>
            </div>
            <div className="mt-3 text-sm text-gray-300 space-y-1">
              <p><span className="font-medium">Branch:</span> {currentUser.branch || "Computer Science"}</p>
              <p><span className="font-medium">Course:</span> {currentUser.course || "B.Tech"}</p>
              <p><span className="font-medium">Scholar ID:</span> {currentUser.scholarId || "123456"}</p>
              <p><span className="font-medium">Email:</span> {currentUser.email || "your.email@example.com"}</p>
            </div>
          </div>
        </div>


        {/* MIDDLE SECTION */}
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-2xl">
            {searchResults.length > 0 ? (
              <div className="mt-6 bg-[#1e293b] p-6 rounded-lg">
                <h2 className="text-xl font-bold mb-4">Search Results</h2>
                <div className="flex flex-wrap gap-4 mb-4">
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

                  <input
                    type="text"
                    placeholder="Department"
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                    className="bg-[#334155] px-4 py-2 rounded"
                  />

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

                  <input
                    type="text"
                    placeholder="Job"
                    value={jobFilter}
                    onChange={(e) => setJobFilter(e.target.value)}
                    className="bg-[#334155] px-4 py-2 rounded"
                  />
                </div>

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
                <div className="bg-[#1e293b] rounded-lg border border-gray-600 overflow-hidden w-full">
                  <div className="flex border-b border-gray-600">
                    {filterOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleTabClick(option)}
                        className={`flex-1 px-6 py-4 text-sm font-medium transition-all duration-300 relative ${selectedFilter === option
                            ? "text-blue-400 bg-[#334155]"
                            : "text-gray-300 hover:text-white hover:bg-[#2a3441]"
                          }`}
                      >
                        {option}
                        {selectedFilter === option && (
                          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400" />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="p-6">
                    {loading && (
                      <div className="text-center py-8">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                        <p className="mt-2 text-gray-400">Loading posts...</p>
                      </div>
                    )}

                    {!loading &&
                      posts.map((post, index) => (
                        <div
                          key={`${selectedFilter}-${post.id}`}
                          className="animate-fade-in-up"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <Post
                            post={post}
                            formatTimeAgo={formatTimeAgo}
                            currentUserId={currentUserId}
                            refreshPosts={fetchPosts}
                          />
                        </div>
                      ))}

                    {!loading && posts.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-gray-400">
                          No posts found for the selected filter.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <style dangerouslySetInnerHTML={{
                  __html: `
                    @keyframes fade-in-up {
                      from {
                        opacity: 0;
                        transform: translateY(20px);
                      }
                      to {
                        opacity: 1;
                        transform: translateY(0);
                      }
                    }
                    .animate-fade-in-up {
                      animation: fade-in-up 0.5s ease-out forwards;
                      opacity: 0;
                    }
                  `
                }} />
              </>
            )}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-full lg:w-96 flex-shrink-0">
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
                { name: "john_doe", img: "https://randomuser.me/api/portraits/men/31.jpg", msg: "liked your photo", time: "2m" },
                { name: "jane_smith", img: "", msg: "started following you", time: "5m" },
                { name: "travel_blog", img: "https://randomuser.me/api/portraits/men/51.jpg", msg: "commented on your post", time: "1h" },
                { name: "photo_junkie", img: "https://randomuser.me/api/portraits/women/29.jpg", msg: "liked your story", time: "3h" },
                { name: "tech_guru", img: "https://randomuser.me/api/portraits/women/24.jpg", msg: "shared your reel", time: "8h" },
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
