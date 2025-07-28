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

  if (loading) return <div className="text-white p-10">Loading...</div>;
  if (!user) return <div className="text-white p-10">User not found.</div>;

  return (
    <div className="min-h-screen bg-[#18191A] text-white overflow-x-hidden">
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* User Info */}
        <div className="flex flex-col items-center">
          <img
            src={user.profileImage || `https://i.pravatar.cc/150?u=${user.id}`}
            alt="profile"
            className="w-40 h-40 rounded-full object-cover border-4 border-blue-600 mb-4"
          />
          <h1 className="text-3xl font-bold mb-1">{user.name}</h1>
          <p className="text-gray-400 mb-1">Department: {user.department}</p>
          <p className="text-gray-400 mb-1">Role: {user.role}</p>
          {user.scholarId && (
            <p className="text-gray-400 mb-1">Scholar ID: {user.scholarId}</p>
          )}
          {user.email && <p className="text-gray-400 mb-1">Email: {user.email}</p>}
          {user.gender && (
            <p className="text-gray-400 mb-1">Gender: {user.gender}</p>
          )}
          {user.dob && (
            <p className="text-gray-400 mb-1">
              DOB: {new Date(user.dob).toLocaleDateString()}
            </p>
          )}
          {user.job && <p className="text-gray-400 mb-4">Job: {user.job}</p>}

          <button className="bg-blue-600 px-6 py-2 rounded-full text-white font-semibold hover:bg-blue-700 transition">
            Message
          </button>
        </div>

        {/* Posts Section */}
        <div className="mt-10 bg-[#242526] rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Posts</h2>

          {user.posts && user.posts.length > 0 ? (
            user.posts.map((post) => (
              <div
                key={post.id}
                className="mb-6 p-4 bg-[#3A3B3C] rounded-lg shadow-md"
              >
                <p className="text-white mb-2">{post.content}</p>

                {post.image && (
                  <img
                    src={post.image}
                    alt="Post"
                    className="w-full max-h-96 object-cover rounded mb-3"
                  />
                )}

                <div className="flex gap-6 items-center text-gray-400 text-sm mt-2">
                  <div className="flex items-center gap-1">
                    <ThumbsUp size={16} />
                    <span>{post.likes?.length || 0} Likes</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle size={16} />
                    <span>{post.comments?.length || 0} Comments</span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  Posted on {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-400">This user has not posted anything yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
