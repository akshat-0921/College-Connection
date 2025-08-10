import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios.jsx";
import { ThumbsUp, MessageCircle } from "lucide-react";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`/users/${id}?includePosts=true`);
        setUser(res.data.data);
      } catch (err) {
        console.error("Error fetching user", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) return <div className="text-white p-10 text-center">Loading...</div>;
  if (!user) return <div className="text-white p-10 text-center">User not found.</div>;

  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">

        {/* User Details Card */}
        <div className="bg-[#1e293b] rounded-lg shadow-lg border border-gray-700 overflow-hidden mb-6">
          <div className="h-32 bg-[#0f172a]"></div>
          <div className="relative px-6 pb-6">
            <div className="absolute -top-16">
              <img
                src={user.profileImage || `https://i.pravatar.cc/150?u=${user.id}`}
                alt="profile"
                className="w-28 h-28 rounded-full border-4 border-[#1e293b] shadow-lg object-cover"
              />
            </div>
            <div className="pt-20">
              <h1 className="text-[1.7rem] font-bold">{user.name}</h1>
              <p className="text-gray-400 text-lg">{user.role || "No role specified"}</p>
              <div className="mt-3 grid grid-cols-2 gap-y-2 text-[0.95rem] text-gray-300">
                <p><span className="font-semibold">Department:</span> {user.department || "N/A"}</p>
                <p><span className="font-semibold">Scholar ID:</span> {user.scholarId || "N/A"}</p>
                <p><span className="font-semibold">Email:</span> {user.email || "your.email@example.com"}</p>
                <p><span className="font-semibold">Gender:</span> {user.gender || "N/A"}</p>
                {user.dob && (
                  <p><span className="font-semibold">DOB:</span> {new Date(user.dob).toLocaleDateString()}</p>
                )}
                <p><span className="font-semibold">Job:</span> {user.job || "N/A"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className={`grid grid-cols-1 ${user.role === "PROFESSOR" ? "lg:grid-cols-3" : "lg:grid-cols-2"} gap-6`}>

          {/* Posts Section */}
          <div className={`${user.role === "PROFESSOR" ? "lg:col-span-2" : "lg:col-span-2"} bg-[#1e293b] rounded-lg p-5 shadow-lg border border-gray-700`}>
            <h2 className="text-xl font-semibold mb-4">Posts</h2>

            {user.posts && user.posts.length > 0 ? (
              user.posts.map((post) => (
                <div
                  key={post.id}
                  className="mb-4 bg-[#0f172a] p-4 rounded-lg border border-gray-700 hover:border-gray-500 transition-all"
                >
                  <p className="text-base text-white mb-3">{post.content}</p>

                  {post.image && (
                    <div className="flex items-center gap-4">
                      <img
                        src={post.image}
                        alt="Post"
                        className="w-3/5 max-h-40 object-cover rounded"
                      />
                      <div className="flex flex-col gap-4 items-start justify-center w-2/5 text-gray-400 text-sm">
                        <div className="flex items-center gap-1 hover:text-gray-300 cursor-pointer">
                          <ThumbsUp size={16} />
                          <span>{post.likes?.length || 0} Likes</span>
                        </div>
                        <div className="flex items-center gap-1 hover:text-gray-300 cursor-pointer">
                          <MessageCircle size={16} />
                          <span>{post.comments?.length || 0} Comments</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="text-[12px] text-gray-500 mt-2">
                    {new Date(post.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-base">This user has not posted anything yet.</p>
            )}
          </div>

          {/* Announcements Section — only for Professors */}
          {user.role === "PROFESSOR" && (
            <div className="bg-[#1e293b] rounded-lg p-5 shadow-lg border border-gray-700">
              <h2 className="text-xl font-semibold mb-4">Announcements</h2>
              <div className="space-y-4 text-sm text-gray-300">
                <div className="bg-[#0f172a] p-3 rounded border border-gray-700">
                  📢 Semester exams start from 10th Sept.
                </div>
                <div className="bg-[#0f172a] p-3 rounded border border-gray-700">
                  🎉 Annual Fest registrations open now!
                </div>
                <div className="bg-[#0f172a] p-3 rounded border border-gray-700">
                  🛑 Library will be closed on Sunday.
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default UserDetail;
