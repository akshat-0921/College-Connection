import React, { useRef, useEffect } from "react";
import {
  FiUser,
  FiSettings,
  FiBarChart2,
  FiBookmark,
  FiMoon,
  FiFlag,
  FiLogOut,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const ProfileDropdown = ({ onClose }) => {
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose(); // Close if click outside
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={dropdownRef}
      className="absolute top-16 right-0 w-64 bg-[#1e293b] text-white rounded-xl shadow-lg border border-gray-700 z-50"
    >
      <ul className="flex flex-col text-[16px] font-medium overflow-hidden">
        <li
          className="px-4 py-2 hover:bg-[#334155] hover:rounded-t-xl flex items-center gap-3 cursor-pointer"
          onClick={() => {
            navigate("/profile");
            onClose();
          }}
        >
          <FiUser /> Profile
        </li>
        <li className="px-4 py-2 hover:bg-[#334155] flex items-center gap-3"
          onClick={() => {
            navigate("/settings");
            onClose();
          }}
        >
          <FiSettings /> Settings
        </li>
        <li className="px-4 py-2 hover:bg-[#334155] flex items-center gap-3">
          <FiBarChart2 /> Your activity
        </li>
        <li className="px-4 py-2 hover:bg-[#334155] flex items-center gap-3">
          <FiBookmark /> Saved
        </li>
        <li className="px-4 py-2 hover:bg-[#334155] flex items-center gap-3">
          <FiMoon /> Switch appearance
        </li>
        <li className="group">
          <div className="border-t border-gray-600 group-hover:border-transparent" />
          <div className="px-4 py-2 hover:bg-[#334155] flex items-center gap-3">
            <FiFlag /> Report a problem
          </div>
        </li>
        <li className="group">
          <div className="border-t border-gray-600 group-hover:border-transparent" />
          <div className="px-4 py-2 hover:bg-[#334155] hover:rounded-b-xl flex items-center gap-3">
            <FiLogOut /> Log out
          </div>
        </li>
      </ul>
    </div>
  );
};

export default ProfileDropdown;
