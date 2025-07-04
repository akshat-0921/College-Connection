import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiHome,
  FiUser,
  FiMessageCircle,
  FiPlus,
  FiCompass,
  FiHeart,
} from "react-icons/fi";
import CreatePost from "./CreatePost";
import ProfileDropdown from "./ProfileDropdown"; // New import

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="bg-[#1e293b] text-white py-6 px-8 flex justify-between items-center w-full relative">
        <h1 className="text-2xl font-bold">Instagram</h1>

        <div className="flex-1 mx-16 max-w-md">
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-[#334155] text-sm text-white placeholder-gray-400 px-5 py-3 rounded-full outline-none"
          />
        </div>

        <div className="flex items-center gap-6 text-2xl relative">
          <FiHome />
          <FiUser />
          <FiMessageCircle />
          <FiPlus
            onClick={() => setIsPostModalOpen(true)}
            className="cursor-pointer"
          />
          <FiCompass />
          <FiHeart />

          <img
            src="https://i.pravatar.cc/32"
            alt="profile"
            className="w-9 h-9 rounded-full object-cover border-2 border-white cursor-pointer"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          />

          {isDropdownOpen && <ProfileDropdown onClose={() => setIsDropdownOpen(false)} />}
        </div>
      </header>

      {isPostModalOpen && <CreatePost onClose={() => setIsPostModalOpen(false)} />}
    </>
  );
};

export default Header;
