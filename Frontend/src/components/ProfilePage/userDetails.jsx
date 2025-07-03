import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios.jsx"
import { Camera } from "lucide-react";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`/users/${id}`);
        setUser(res.data.data);
      } catch (err) {
        console.error("Error fetching user", err);
      }
    };
    fetchUser();
  }, [id]);

  if (!user) return <div className="text-white p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#18191A] text-white overflow-x-hidden">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex flex-col items-center">
          <img
            src={`https://i.pravatar.cc/150?u=${user.id}`}
            alt="profile"
            className="w-40 h-40 rounded-full object-cover border-4 border-blue-600 mb-4"
          />
          <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
          <p className="text-gray-400 mb-2">{user.department}</p>
          <p className="text-gray-400 mb-4">Role: {user.role}</p>
          <button className="bg-blue-600 px-6 py-2 rounded-full text-white font-semibold hover:bg-blue-700 transition">
            Message
          </button>
        </div>

        {/* Posts placeholder */}
        <div className="mt-10 bg-[#242526] rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Posts</h2>
          <p className="text-gray-400">This user's posts will appear here soon.</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
