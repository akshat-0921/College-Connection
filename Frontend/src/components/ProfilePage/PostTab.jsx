import React, { useState, useEffect, useRef } from "react";
import { Video, Image, Flag, MoreHorizontal } from "lucide-react";
import UpdatePostModal from "./UpdatePost";
import VisibilityModal from "./VisibilityUpdate";
import CommentModal from "../HomePage/Comment.jsx";
import axios from "../api/axios";

const PostTab = ({ posts, setPosts, profilePhoto }) => {
  const [popupPostId, setPopupPostId] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [visibilityPost, setVisibilityPost] = useState(null);
  const [showCommentsModal, setShowCommentsModal] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState(null);

  const popupRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setPopupPostId(null);
      }
    };

    if (popupPostId !== null) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [popupPostId]);

  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const res = await axios.delete(`/auth/post/${postId}`);
      if (res.data.success) {
        setPosts((prev) => prev.filter((p) => p.id !== postId));
        alert("Post Deleted Successfully");
      } else {
        alert("Failed to delete the post.");
      }
    } catch (err) {
      console.error("Delete post error:", err);
      alert("An error occurred while deleting the post.");
    }
  };

  return (
    <div className="px-4 mt-10">
      {/* Intro + What's on your mind */}
      <div className="flex gap-6 mb-10">
        <div className="w-80 bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Intro</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            Studies B. Tech (Electronics and Communication Engineering) at
            NIT Silchar 2022–present.
          </p>
          <div className="space-y-3">
            <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg transition-colors">
              Edit bio
            </button>
            <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg transition-colors">
              Edit details
            </button>
            <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg transition-colors">
              Add featured
            </button>
          </div>
        </div>
        <div className="flex-1 bg-gray-800 rounded-lg p-4 flex items-start gap-4">
          <img
            src={profilePhoto || "/api/placeholder/40/40"}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <input
              type="text"
              placeholder="What's on your mind?"
              className="w-full bg-gray-700 text-white p-3 rounded-full focus:outline-none"
            />
            <div className="flex justify-between items-center mt-4 px-2 text-sm">
              <button className="flex items-center gap-2 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors">
                <Video size={16} className="text-red-500" />
                <span className="text-gray-300 hover:text-white">Live video</span>
              </button>
              <button className="flex items-center gap-2 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors">
                <Image size={16} className="text-green-500" />
                <span className="text-gray-300 hover:text-white">Photo/video</span>
              </button>
              <button className="flex items-center gap-2 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors">
                <Flag size={16} className="text-blue-500" />
                <span className="text-gray-300 hover:text-white">Life event</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Posts List */}
      <h2 className="text-2xl font-semibold text-white mb-2">My Posts</h2>
      <hr className="border-t-2 border-[#2c3240] mb-6" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-gray-900 rounded-lg overflow-hidden shadow-lg relative"
          >
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={post.author?.profileImage || "/api/placeholder/32/32"}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-medium text-white">{post.author?.name}</h3>
                  <p className="text-xs text-gray-400">
                    {new Date(post.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="relative">
                <button
                  onClick={() =>
                    setPopupPostId(popupPostId === post.id ? null : post.id)
                  }
                  className="text-gray-400 hover:text-white"
                >
                  <MoreHorizontal size={20} />
                </button>
                {popupPostId === post.id && (
                  <div
                    ref={popupRef}
                    className="absolute right-0 top-8 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50 w-40 text-sm"
                  >
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-700 text-white"
                      onClick={() => {
                        setEditingPost(post);
                        setPopupPostId(null);
                      }}
                    >
                      Update
                    </button>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-700 text-white"
                      onClick={() => {
                        setVisibilityPost(post);
                        setPopupPostId(null);
                      }}
                    >
                      Visibility
                    </button>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-red-600 text-red-400"
                      onClick={() => handleDelete(post.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-700 text-gray-400"
                      onClick={() => setPopupPostId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
            {post.image && (
              <div className="aspect-square">
                <img
                  src={post.image}
                  alt="Post"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-4">
              <p className="text-sm text-gray-300 mb-2">{post.content}</p>
              <p className="font-medium text-white mb-2">
                {post.likes.length} likes
              </p>
              <button
                onClick={() => {
                  setSelectedPostId(post.id);
                  setShowCommentsModal(true);
                }}
                className="text-sm text-gray-400 hover:text-gray-300"
              >
                View all {post.comments.length} comments
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modals */}
      {editingPost && (
        <UpdatePostModal
          post={editingPost}
          onClose={() => setEditingPost(null)}
          onUpdated={(updatedPost) => {
            setPosts((prev) =>
              prev.map((p) => (p.id === updatedPost.id ? updatedPost : p))
            );
            setEditingPost(null);
          }}
        />
      )}
      {visibilityPost && (
        <VisibilityModal
          post={visibilityPost}
          onClose={() => setVisibilityPost(null)}
          onUpdated={(updatedPost) => {
            setPosts((prev) =>
              prev.map((p) => (p.id === updatedPost.id ? updatedPost : p))
            );
            setVisibilityPost(null);
          }}
        />
      )}

      {/* Comment Modal */}
      {showCommentsModal && selectedPostId && (
        <CommentModal
          postId={selectedPostId}
          onClose={() => setShowCommentsModal(false)}
          refreshPosts={() => {}}
        />
      )}
    </div>
  );
};

export default PostTab;
