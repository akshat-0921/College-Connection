import React, { useState, useEffect } from "react";
import axios from "../api/axios";
import CommentModal from "./Comment.jsx";
import PostOptions from "./PostOptions";
import {
  AiFillHeart,
  AiOutlineHeart,
} from "react-icons/ai";
import {
  FiMessageCircle,
  FiSend,
} from "react-icons/fi";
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
      <article className="bg-[#1e293b] rounded-lg mb-6 max-w-2xl mx-auto shadow-lg overflow-hidden border border-gray-700">
        {/* Header */}
        <header className="flex items-center gap-3 p-4 border-b border-gray-700">
          <img
            src={post.author?.profileImage || "https://via.placeholder.com/150"}
            alt="avatar"
            className="w-12 h-12 rounded-full object-cover border-2 border-blue-600"
          />
          <div>
            <p className="font-semibold text-white">{post.author?.name || "Unknown"}</p>
            <p className="text-xs text-gray-400">{formatTimeAgo(post.createdAt)}</p>
          </div>
          <div className="ml-auto relative">
            <button
              aria-label="Post options"
              onClick={() => setShowOptions((prev) => !prev)}
              className="text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 rounded"
              title="More options"
            >
              &#8230;
            </button>
            {showOptions && (
              <PostOptions
                postId={post.id}
                isFavorited={post.isFavoritedByCurrentUser}
                onClose={() => setShowOptions(false)}
              />
            )}
          </div>
        </header>

        {/* Image */}
        {post.image && (
          <div className="w-full h-64 bg-gray-900">
            <img
              src={post.image}
              alt="post"
              className="w-full h-full object-cover select-none"
              loading="lazy"
              draggable={false}
            />
          </div>
        )}

        {/* Content & actions */}
        <section className="p-4 text-gray-200">
          <div className="flex items-center gap-6 mb-3 text-2xl">
            <button
              aria-label={liked ? "Unlike post" : "Like post"}
              onClick={handleLikeToggle}
              className={`transition-colors duration-200 ${
                liked ? "text-red-500" : "text-gray-400 hover:text-red-500"
              } focus:outline-none focus:ring-2 focus:ring-red-500 rounded`}
              title={liked ? "Unlike" : "Like"}
            >
              {liked ? <AiFillHeart /> : <AiOutlineHeart />}
            </button>

            <button
              aria-label="Open comments"
              onClick={handleCommentClick}
              className="text-gray-400 hover:text-blue-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"
              title="Comments"
            >
              <FiMessageCircle />
            </button>

            <button
              aria-label="Share post"
              className="text-gray-400 cursor-default"
              title="Share (coming soon)"
              disabled
            >
              <FiSend />
            </button>

            <button
              aria-label={saved ? "Unsave post" : "Save post"}
              onClick={handleSaveToggle}
              className="ml-auto text-gray-400 hover:text-yellow-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded"
              title={saved ? "Unsave" : "Save"}
            >
              {saved ? <BsBookmarkFill size={22} /> : <BsBookmark size={22} />}
            </button>
          </div>

          <p className="font-semibold mb-2">{likesCount} {likesCount === 1 ? "like" : "likes"}</p>

          <p className="mb-3 whitespace-pre-line">{post.content}</p>

          {post.comments?.length > 0 && (
            <p
              onClick={handleCommentClick}
              className="text-sm text-blue-400 cursor-pointer hover:underline select-none"
              title={`View all ${post.comments.length} comment${post.comments.length !== 1 ? "s" : ""}`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") handleCommentClick();
              }}
            >
              View all {post.comments.length} comment{post.comments.length !== 1 ? "s" : ""}
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommentSubmit();
            }}
            className="flex items-center border-t border-gray-700 mt-4 pt-3"
            aria-label="Add or update comment"
          >
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              disabled={isSubmitting}
              placeholder={hasCommented ? "Update your comment…" : "Add a comment…"}
              className="flex-grow bg-[#273449] rounded-md px-3 py-2 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              aria-required="true"
              aria-invalid={commentText.trim() === ""}
            />
            <button
              type="submit"
              disabled={isSubmitting || commentText.trim() === ""}
              className={`ml-3 px-4 py-2 rounded-md font-semibold transition ${
                commentText.trim() !== ""
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
              aria-label={hasCommented ? "Update comment" : "Post comment"}
            >
              {hasCommented ? "Update" : "Post"}
            </button>
          </form>
        </section>
      </article>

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
