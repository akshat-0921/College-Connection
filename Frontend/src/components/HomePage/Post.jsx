// ...same imports
import React, { useState, useEffect } from "react";
import axios from "../api/axios";
import CommentModal from "./Comment.jsx";
import PostOptions from "./PostOptions";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";

const Post = ({ post, formatTimeAgo, currentUserId, refreshPosts }) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [saved, setSaved] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [existingCommentId, setExistingCommentId] = useState(null);
  const [hasCommented, setHasCommented] = useState(false);
  const [showCommentsModal, setShowCommentsModal] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    setLiked(!!post.isLikedByCurrentUser);
    setSaved(!!post.isSavedByCurrentUser);

    if (post.hasCommentedByCurrentUser && post.currentUserComment) {
      setExistingCommentId(post.currentUserComment.id);
      setHasCommented(true);
    } else {
      setExistingCommentId(null);
      setHasCommented(false);
    }

    setCommentText("");
  }, [post]);

  const handleLikeToggle = async () => {
    try {
      const res = await axios.post(`/auth/posts/${post.id}/like-toggle`);
      if (res.status === 200) {
        setLiked((prev) => !prev);
        setLikesCount((prev) => prev + (liked ? -1 : 1));
      }
    } catch (err) {
      console.error("Like toggle failed", err);
    }
  };

  const handleSaveToggle = async () => {
    try {
      if (saved) {
        const res = await axios.delete(`/auth/posts/${post.id}/unsave`);
        if (res.status === 200) setSaved(false);
      } else {
        const res = await axios.post(`/auth/posts/${post.id}/save`);
        if (res.status === 200) setSaved(true);
      }
    } catch (err) {
      console.error("Save toggle failed", err);
    }
  };

  const handleCommentSubmit = async () => {
    if (!commentText.trim()) return;
    setIsSubmitting(true);

    try {
      if (hasCommented && existingCommentId) {
        const res = await axios.put(`/auth/comments/${existingCommentId}`, {
          content: commentText.trim(),
        });
        if (res.status === 200) {
          alert("Comment Updated");
          setCommentText("");
        }
      } else {
        const res = await axios.post(`/auth/posts/${post.id}/comments`, {
          content: commentText.trim(),
        });
        if (res.status === 201) {
          alert("Comment Created");
          setExistingCommentId(res.data.comment.id);
          setHasCommented(true);
          setCommentText("");
          refreshPosts?.();
        }
      }
    } catch (err) {
      console.error("Comment submit failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCommentClick = () => {
    if (post.hasCommentedByCurrentUser && post.currentUserComment) {
      setCommentText(post.currentUserComment.content);
    } else {
      setCommentText("");
    }
    setShowCommentsModal(true);
  };

  return (
    <>
      <div className="bg-[#1e293b] rounded-lg mb-6 overflow-hidden shadow">
        <div className="flex items-center gap-3 p-4">
          <img
            src={post.author?.profileImage || "https://via.placeholder.com/150"}
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
          <p className="font-semibold">{post.author?.name || "Unknown"}</p>
          <div className="ml-auto text-xl cursor-pointer relative">
            <span onClick={() => setShowOptions((prev) => !prev)}>•••</span>
            {showOptions && (
              <PostOptions
                postId={post.id}
                isFavorited={post.isFavoritedByCurrentUser}
                onClose={() => setShowOptions(false)}
              />
            )}
          </div>
        </div>

        {post.image && (
          <div className="w-full h-[400px] overflow-hidden">
            <img
              src={post.image}
              alt="post"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-4">
          <div className="flex gap-4 text-xl mb-2">
            <span
              onClick={handleLikeToggle}
              className="cursor-pointer transition-colors duration-200"
            >
              {liked ? "❤️" : "🤍"}
            </span>
            <span
              onClick={handleCommentClick}
              className="cursor-pointer transition-colors duration-200"
            >
              💬
            </span>
            <span>📤</span>
            <span
              onClick={handleSaveToggle}
              className="ml-auto cursor-pointer transition-all duration-200"
            >
              {saved ? (
                <BsBookmarkFill className="text-white" size={20} />
              ) : (
                <BsBookmark className="text-white" size={20} />
              )}
            </span>
          </div>

          <p className="font-semibold">{likesCount} likes</p>
          <p className="mt-1">{post.content}</p>
          <p className="text-sm text-gray-400 mt-1">
            {formatTimeAgo(post.createdAt)}
          </p>

          {post.comments?.length > 0 && (
            <p
              className="text-sm text-gray-400 mt-1 cursor-pointer hover:text-gray-300 transition"
              onClick={handleCommentClick}
            >
              View all ({post.comments.length}) comment
              {post.comments.length !== 1 ? "s" : ""}
            </p>
          )}

          <div className="flex items-center border-t border-gray-600 mt-3 pt-2">
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              disabled={isSubmitting}
              className="flex-1 bg-transparent outline-none text-sm"
              placeholder={
                hasCommented ? "Update your comment…" : "Add a comment…"
              }
            />

            {commentText.trim() && (
              <button
                onClick={handleCommentSubmit}
                disabled={isSubmitting}
                className="ml-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition"
              >
                {hasCommented ? "UPDATE" : "POST"}
              </button>
            )}
          </div>
        </div>
      </div>

      {showCommentsModal && (
        <CommentModal
          postId={post.id}
          currentUserId={currentUserId}
          onClose={() => setShowCommentsModal(false)}
          refreshPosts={refreshPosts}
        />
      )}
    </>
  );
};

export default Post;
