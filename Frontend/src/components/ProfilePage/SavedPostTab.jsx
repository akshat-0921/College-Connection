import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import { BsBookmarkFill, BsStarFill } from "react-icons/bs";
import { formatDistanceToNow } from "date-fns";

const SavedPostTab = () => {
  const [likedPosts, setLikedPosts] = useState([]);
  const [savedPosts, setSavedPosts] = useState([]);
  const [favoritePosts, setFavoritePosts] = useState([]);

  useEffect(() => {
    fetchLikedPosts();
    fetchSavedPosts();
    fetchFavoritePosts();
  }, []);

  const fetchLikedPosts = async () => {
    try {
      const res = await axios.get("/auth/liked-posts");
      if (res.status === 200) setLikedPosts(res.data.posts);
    } catch (err) {
      console.error("Failed to fetch liked posts:", err);
    }
  };

  const fetchSavedPosts = async () => {
    try {
      const res = await axios.get("/auth/saved-posts");
      if (res.status === 200) setSavedPosts(res.data.posts);
    } catch (err) {
      console.error("Failed to fetch saved posts:", err);
    }
  };

  const fetchFavoritePosts = async () => {
    try {
      const res = await axios.get("/auth/favorite-posts");
      if (res.status === 200) setFavoritePosts(res.data.posts);
    } catch (err) {
      console.error("Failed to fetch favorite posts:", err);
    }
  };

  const toggleLike = async (postId) => {
    try {
      const res = await axios.post(`/auth/posts/${postId}/like-toggle`);
      if (res.status === 200) fetchLikedPosts();
    } catch (err) {
      console.error("Failed to toggle like:", err);
    }
  };

  const unsavePost = async (postId) => {
    try {
      const res = await axios.delete(`/auth/posts/${postId}/unsave`);
      if (res.status === 200) fetchSavedPosts();
    } catch (err) {
      console.error("Unsave failed:", err);
    }
  };

  const unfavoritePost = async (postId) => {
    try {
      const res = await axios.delete("/auth/remove-favorite", {
        data: { postId },
      });
      if (res.status === 200) fetchFavoritePosts();
    } catch (err) {
      console.error("Unfavorite failed:", err);
    }
  };

  return (
    <div className="px-4 mt-10 text-white">
      <div className="flex gap-6 mb-10">
        {/* Left Column */}
        <div className="w-80 flex flex-col gap-6">
          {/* Intro */}
          <div className="bg-[#1e293b] rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Intro</h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Studies B. Tech (Electronics and Communication Engineering) at NIT
              Silchar 2022–present.
            </p>
            <div className="space-y-3">
              <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg transition-colors text-white font-medium">
                Edit bio
              </button>
              <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg transition-colors text-white font-medium">
                Edit details
              </button>
              <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg transition-colors text-white font-medium">
                Add featured
              </button>
            </div>
          </div>

          {/* Liked Posts */}
          <div className="bg-[#1e293b] rounded-lg p-4">
            <h3 className="font-semibold text-lg text-red-400 mb-4 flex items-center gap-2">
              ❤️ Liked Posts
            </h3>
            {likedPosts.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">No results found.</p>
            ) : (
              <>
                <div className="space-y-3">
                  {likedPosts.slice(0, 5).map((post) => (
                    <div
                      key={post.id}
                      className="bg-gray-800 px-3 py-2 rounded-lg flex items-center gap-3"
                    >
                      <img
                        src={post.image || "https://via.placeholder.com/48"}
                        className="w-12 h-12 object-cover rounded-md"
                        alt="liked"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white text-sm font-medium truncate">
                            {post.author?.name || "Unknown"}
                          </span>
                          <span
                            className="cursor-pointer text-lg"
                            onClick={() => toggleLike(post.id)}
                          >
                            ❤️
                          </span>
                        </div>
                        <p className="text-white text-xs truncate">{post.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-4 w-full text-center bg-gray-700 hover:bg-gray-600 py-2 rounded-lg text-sm transition-colors text-white font-medium">
                  See More
                </button>
              </>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Favorite Posts */}
          <div className="bg-[#1e293b] rounded-lg p-6">
            <h3 className="font-semibold text-lg mb-3 text-yellow-400 flex items-center gap-2">
              <BsStarFill size={16} className="text-yellow-400" /> Favorite Posts
            </h3>
            {favoritePosts.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">No results found.</p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {favoritePosts.slice(0, 2).map((post) => (
                    <div
                      key={post.id}
                      className="bg-gray-800 rounded-lg overflow-hidden"
                    >
                      <img
                        src={post.image || "https://via.placeholder.com/200"}
                        className="w-full h-64 object-cover"
                        alt="favorite"
                      />
                      <div className="p-4 space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img
                              src={
                                post.author?.profileImage ||
                                "https://via.placeholder.com/40"
                              }
                              className="w-6 h-6 rounded-full object-cover"
                              alt="Author"
                            />
                            <span className="text-white text-sm">
                              {post.author?.name || "Unknown"}
                            </span>
                          </div>
                          <BsStarFill
                            size={16}
                            className="text-yellow-400 cursor-pointer"
                            onClick={() => unfavoritePost(post.id)}
                          />
                        </div>
                        <p className="text-white text-sm font-medium truncate">
                          {post.content}
                        </p>
                        {post.createdAt && (
                          <p className="text-gray-400 text-xs">
                            {formatDistanceToNow(new Date(post.createdAt), {
                              addSuffix: true,
                            })}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full text-center bg-gray-700 hover:bg-gray-600 py-2 rounded-lg text-sm transition-colors text-white font-medium">
                  See More
                </button>
              </>
            )}
          </div>

          {/* Saved Posts */}
          <div className="bg-[#1e293b] rounded-lg p-4">
            <h3 className="font-semibold text-lg text-white mb-4 flex items-center gap-2">
              <BsBookmarkFill size={16} className="text-white" /> Saved Posts
            </h3>
            {savedPosts.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">No results found.</p>
            ) : (
              <>
                <div className="space-y-4">
                  {savedPosts.slice(0, 3).map((post) => (
                    <div
                      key={post.id}
                      className="bg-gray-800 p-3 rounded-lg flex items-start gap-3"
                    >
                      <img
                        src={post.image || "https://via.placeholder.com/80"}
                        className="w-20 h-20 object-cover rounded-md"
                        alt="saved"
                      />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-white text-sm font-semibold">
                            {post.author?.name || "Unknown"}
                          </span>
                          <BsBookmarkFill
                            className="text-white cursor-pointer"
                            onClick={() => unsavePost(post.id)}
                          />
                        </div>
                        <p className="text-white text-sm">{post.content}</p>
                        {post.createdAt && (
                          <p className="text-gray-400 text-xs">
                            {formatDistanceToNow(new Date(post.createdAt), {
                              addSuffix: true,
                            })}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-4 w-full text-center bg-gray-700 hover:bg-gray-600 py-2 rounded-lg text-sm transition-colors text-white font-medium">
                  See More
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedPostTab;
