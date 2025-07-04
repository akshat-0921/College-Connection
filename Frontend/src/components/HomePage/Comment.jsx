
import React, { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Heart, Trash2 } from "lucide-react";
import axios from "../api/axios";

const getTimeAgo = (dateString) => {
  try {
    const date = new Date(dateString);
    if (isNaN(date)) throw new Error("Invalid date");
    return formatDistanceToNow(date, { addSuffix: true });
  } catch {
    return "some time ago";
  }
};

const CommentModal = ({ postId, currentUserId, onClose, refreshPosts }) => {
  const [allComments, setAllComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await axios.get(`/auth/posts/${postId}/comments`);
        if (res.status === 200) {
          setAllComments(res.data.comments);
        }
      } catch (err) {
        console.error("Failed to fetch comments:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [postId]);

  const handleDelete = async (commentId) => {
    try {
      const res = await axios.delete(`/auth/comments/${commentId}`);
      if (res.status === 200) {
        alert("Comment deleted");
        setAllComments((prev) => prev.filter((c) => c.id !== commentId));
        refreshPosts?.();
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleLikeToggle = async (commentId) => {
    try {
      const res = await axios.post(`/auth/comments/${commentId}/like-toggle`);
      if (res.status === 200) {
        setAllComments((prev) =>
          prev.map((comment) =>
            comment.id === commentId
              ? {
                  ...comment,
                  likeCount: comment.isLikedByCurrentUser
                    ? (comment.likeCount || 0) - 1
                    : (comment.likeCount || 0) + 1,
                  isLikedByCurrentUser: !comment.isLikedByCurrentUser,
                }
              : comment
          )
        );
      }
    } catch (err) {
      console.error("Like toggle failed:", err);
    }
  };

  const getCurrentUserId = () => {
    if (!currentUserId) {
      const storedUserId = localStorage.getItem("userId");
      console.log("Using fallback user ID from localStorage:", storedUserId);
      return storedUserId;
    }
    return currentUserId;
  };

  const actualCurrentUserId = getCurrentUserId();

  const isCurrentUserComment = (comment) => {
    if (!actualCurrentUserId || !comment.author?.id) return false;

    const commentAuthorId = String(comment.author.id);
    const currentId = String(actualCurrentUserId);

    return commentAuthorId === currentId;
  };

  const currentUserComments = allComments.filter((comment) =>
    isCurrentUserComment(comment)
  );
  const otherComments = allComments.filter(
    (comment) => !isCurrentUserComment(comment)
  );

  const sortedOtherComments = otherComments.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const sortedCurrentUserComments = currentUserComments.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const sortedComments = [...sortedCurrentUserComments, ...sortedOtherComments];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#121212] w-full max-w-xl max-h-[80vh] overflow-y-auto rounded-lg p-4">
        <div className="flex justify-between items-center mb-4 border-b border-gray-600 pb-2">
          <h2 className="text-lg font-semibold text-white">
            All Comments ({allComments.length})
          </h2>
          <button
            onClick={() => {
              onClose();
            }}
            className="text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        {loading ? (
          <p className="text-gray-400">Loading comments...</p>
        ) : allComments.length === 0 ? (
          <p className="text-gray-400">No comments yet.</p>
        ) : (
          <div>
            {sortedComments.map((comment) => {
              const isCurrentUser = isCurrentUserComment(comment);

              return (
                <div
                  key={comment.id}
                  className={`flex items-start gap-3 py-3 border-b border-gray-700 ${
                    isCurrentUser
                      ? "bg-blue-900 bg-opacity-20 rounded-lg px-2 mb-2"
                      : ""
                  }`}
                >
                  <img
                    src={
                      comment.author?.profileImage ||
                      "https://via.placeholder.com/50"
                    }
                    alt="user"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-white text-sm">
                      <span
                        className={`font-semibold ${
                          isCurrentUser ? "text-green-400" : "text-blue-400"
                        }`}
                      >
                        {comment.author?.name || "Unknown User"}
                        {isCurrentUser && " (You)"}
                      </span>{" "}
                      {comment.content}
                    </p>
                    <div className="text-gray-400 text-xs flex items-center gap-4 mt-1">
                      <span>{getTimeAgo(comment.createdAt)}</span>
                      <span>{comment.likeCount || 0} likes</span>
                    </div>
                  </div>

                  {isCurrentUser ? (
                    <button
                      onClick={() => handleDelete(comment.id)}
                      className="text-red-400 hover:text-red-600 p-1 rounded hover:bg-red-500 hover:bg-opacity-20 transition-colors"
                    >
                      <Trash2 size={16} className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleLikeToggle(comment.id)}
                      className="p-1 transition-colors"
                    >
                      <Heart
                        size={16}
                        className={`w-4 h-4 mr-[5px] mt-[1px] ${
                          comment.isLikedByCurrentUser
                            ? "text-red-500 fill-current hover:text-red-400"
                            : "text-gray-400 hover:text-red-400"
                        }`}
                      />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentModal;
