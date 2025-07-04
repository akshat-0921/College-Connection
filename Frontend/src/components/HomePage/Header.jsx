import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";
import {
  FiHome,
  FiUser,
  FiMessageCircle,
  FiPlus,
  FiCompass,
  FiHeart,
} from "react-icons/fi";
import CreatePost from "./CreatePost";
import ProfileDropdown from "./ProfileDropdown"; // ✅ from first

const Header = ({ setSearchResults }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false); // ✅ from first
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchQuery.trim() === "") {
        setSearchSuggestions([]);
        return;
      }

      try {
        const res = await axios.get(`/users/search?q=${searchQuery}&limit=10`);
        setSearchSuggestions(res.data.data);
      } catch (error) {
        console.error("Search error:", error);
      }
    };

    const debounce = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounce);
  }, [searchQuery]);

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`/users/search?q=${searchQuery}`);
      setSearchResults(res.data.data);
    } catch (error) {
      console.error("Search submit error:", error);
    }
  };

  return (
    <>
      <header className="bg-[#1e293b] text-white py-6 px-8 flex justify-between items-center w-full relative">
        <h1 className="text-2xl font-bold">Instagram</h1>

        <div className="flex-1 mx-16 max-w-md relative">
          <form onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-[#334155] text-sm text-white placeholder-gray-400 px-5 py-3 rounded-full outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {searchSuggestions.length > 0 && (
            <div className="absolute bg-[#1e293b] mt-2 rounded-lg shadow-lg w-full z-50 max-h-72 overflow-y-auto">
              {searchSuggestions.map((user) => (
                <div
                  key={user.id}
                  className="px-4 py-2 hover:bg-[#334155] cursor-pointer flex items-center gap-3"
                  onClick={() => navigate(`/user/${user.id}`)}
                >
                  <img
                    src={`https://i.pravatar.cc/32?u=${user.id}`}
                    alt="avatar"
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-xs text-gray-400">{user.department}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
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

          {isDropdownOpen && (
            <div ref={dropdownRef}>
              <ProfileDropdown onClose={() => setIsDropdownOpen(false)} /> {/* ✅ from first */}
            </div>
          )}
        </div>
      </header>

      {isPostModalOpen && <CreatePost onClose={() => setIsPostModalOpen(false)} />}
    </>
  );
};

export default Header;
