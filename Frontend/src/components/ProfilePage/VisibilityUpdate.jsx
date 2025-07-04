// Patch into your Profile.jsx
// Add this new VisibilityModal component in same file or separately

import React, { useRef, useEffect, useState } from "react";
import { MdPublic } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import axios from "../api/axios";

const VisibilityModal = ({ post, onClose, onUpdated }) => {
  const modalRef = useRef(null);
  const [selected, setSelected] = useState(
    post.visibility === "GRPS_ONLY" ? "Groups Only" : "Public"
  );
  const visibilityMap = {
    "Groups Only": "GRPS_ONLY",
    Public: "PUBLIC",
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = async (option) => {
    setSelected(option);
    try {
      const res = await axios.put(`/auth/post/${post.id}`, {
        visibility: visibilityMap[option],
      });
      if (res.data.success) {
        onUpdated(res.data.post);
        alert("Successfully Updated")
        onClose();
      } else {
        alert("Update failed");
      }
    } catch (err) {
      console.error("Visibility update error:", err);
      alert("Update error");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div
        ref={modalRef}
        className="bg-gray-800 text-white rounded-lg shadow-lg p-4 w-64"
      >
        <p className="font-semibold mb-3">Select visibility:</p>
        <div
          onClick={() => handleSelect("Public")}
          className={`flex items-center gap-2 px-4 py-2 cursor-pointer rounded-md hover:bg-gray-700 ${
            selected === "Public" ? "bg-gray-700" : ""
          }`}
        >
          ✅ <MdPublic /> Public
        </div>
        <div
          onClick={() => handleSelect("Groups Only")}
          className={`flex items-center gap-2 px-4 py-2 cursor-pointer rounded-md hover:bg-gray-700 ${
            selected === "Groups Only" ? "bg-gray-700" : ""
          }`}
        >
          👥 <FaUsers /> Groups Only
        </div>
        <button
          onClick={onClose}
          className="mt-4 w-full py-2 text-sm bg-gray-700 rounded-md hover:bg-gray-600"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default VisibilityModal;
