import React, { useEffect, useRef, useState } from "react";
import { MdPublic } from "react-icons/md";
import { BsImage, BsEmojiSmile } from "react-icons/bs";
import axios from "../api/axios.jsx";

const CreatePost = ({ onClose, onPostCreated }) => {
  const [audience, setAudience] = useState("Public");
  const [isAudienceDropdownOpen, setIsAudienceDropdownOpen] = useState(false);
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const audienceRef = useRef(null);
  const fileInputRef = useRef(null);
  const modalRef = useRef(null);

  const visibilityMap = {
    Public: "PUBLIC",
    "Groups Only": "GRPS_ONLY",
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        audienceRef.current &&
        !audienceRef.current.contains(event.target)
      ) {
        setIsAudienceDropdownOpen(false);
      }
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

    const handlePostSubmit = async () => {
    if (!content.trim() && !image) return;

    try {
      setIsLoading(true);
      const formData = new FormData();
      formData.append("content", content);
      formData.append("visibility", visibilityMap[audience]);
      if (image) formData.append("image", image);

      const res = await axios.post("/auth/post", formData);

      if (res.data.success) {
        alert("Post Successfully Created");
        onClose();
        onPostCreated?.(); // ✅ trigger refresh
      } else {
        alert("Post creation failed.");
      }
    } catch (err) {
      console.error("Post error:", err);
      alert(err.response?.data?.message || "Failed to post.");
    } finally {
      setIsLoading(false);
    }
  };
  // const handlePostSubmit = async () => {
  //   if (!content.trim() && !image) return;

  //   try {
  //     setIsLoading(true);
  //     const formData = new FormData();
  //     formData.append("content", content);
  //     formData.append("visibility", visibilityMap[audience]);
  //     if (image) formData.append("image", image);

  //     const res = await axios.post("/auth/post", formData);

  //     if (res.data.success) {
  //       console.log("Post created:", res.data.post);
  //       alert("Post Successfully Created");
  //       onClose();
  //     } else {
  //       alert("Post creation failed.");
  //     }
  //   } catch (err) {
  //     console.error("Post error:", err);
  //     alert(err.response?.data?.message || "Failed to post.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center px-2">
      <div
        ref={modalRef}
        className="bg-[#1e293b] rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6 relative"
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-white text-xl font-bold"
        >
          ✕
        </button>

        <div className="flex items-center gap-3 mb-4">
          <img
            src="https://i.pravatar.cc/40"
            alt="Abhay"
            className="w-10 h-10 rounded-full object-cover border-2 border-white"
          />
          <div className="flex flex-col">
            <p className="text-white font-semibold text-sm">Abhay Das</p>
            <div className="mt-1 relative" ref={audienceRef}>
              <div
                onClick={() => setIsAudienceDropdownOpen(!isAudienceDropdownOpen)}
                className="flex items-center gap-1 text-xs text-gray-300 bg-gray-700 px-3 py-0.5 rounded-full w-fit cursor-pointer"
              >
                <MdPublic className="text-white text-sm" />
                {audience}
              </div>

              {isAudienceDropdownOpen && (
                <div className="absolute top-8 left-0 bg-[#1e293b] text-white border border-gray-600 rounded-md shadow-md z-50 w-40 text-sm">
                  <div
                    onClick={() => {
                      setAudience("Public");
                      setIsAudienceDropdownOpen(false);
                    }}
                    className={`px-4 py-2 cursor-pointer hover:bg-[#334155] flex items-center gap-2 ${
                      audience === "Public" ? "bg-[#334155]" : ""
                    }`}
                  >
                    ✅ Public
                  </div>
                  <div
                    onClick={() => {
                      setAudience("Groups Only");
                      setIsAudienceDropdownOpen(false);
                    }}
                    className={`px-4 py-2 cursor-pointer hover:bg-[#334155] flex items-center gap-2 ${
                      audience === "Groups Only" ? "bg-[#334155]" : ""
                    }`}
                  >
                    👥 Groups Only
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border border-gray-600 rounded-lg p-3 mb-4">
          <textarea
            rows="4"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full bg-transparent text-white placeholder-gray-400 border-none outline-none resize-none"
          />
        </div>

        {previewUrl && (
          <div className="mb-4">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-auto rounded-lg border border-gray-600"
            />
          </div>
        )}

        <div className="border border-gray-600 rounded-lg p-3 mb-4">
          <p className="text-white font-semibold mb-2">Add to your post</p>
          <div className="flex gap-4 text-2xl items-center">
            <BsImage
              className="text-green-400 cursor-pointer"
              onClick={() => fileInputRef.current.click()}
            />
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden"
            />
            <BsEmojiSmile className="text-yellow-300 cursor-pointer" />
          </div>
        </div>

        <button
          onClick={handlePostSubmit}
          disabled={isLoading || (!content.trim() && !image)}
          className={`w-full text-white py-2 rounded-lg transition-all duration-200 ${
            isLoading || (!content.trim() && !image)
              ? "bg-[#0f172a] opacity-60 cursor-not-allowed"
              : "bg-[#334155] hover:bg-[#475569]"
          }`}
        >
          {isLoading ? "Posting..." : "Post"}
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
