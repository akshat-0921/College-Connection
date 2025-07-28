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
import ProfileDropdown from "./ProfileDropdown";

const Header = ({ setSearchResults }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [currentUser, setCurrentUser] = useState(null); // State for the logged-in user
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  
  // Fetch the current user's data on component mount
  useEffect(() => {
    const fetchCurrentUser = async () => {
        try {
            const res = await axios.get('/api/profile');
            if (res.data.success) {
                setCurrentUser(res.data.user);
            }
        } catch (error) {
            console.error("Failed to fetch current user:", error);
        }
    };
    fetchCurrentUser();
  }, []);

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
        // Ensure your search endpoint returns users with the profileImage field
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

  const defaultAvatar = 'https://via.placeholder.com/32/4B5563/FFFFFF?text=U';

  return (
    <>
      <header className="bg-[#1e293b] text-white py-4 px-6 flex justify-between items-center w-full sticky top-0 z-40">
        <h1 className="text-2xl font-bold cursor-pointer" onClick={() => navigate('/')}>CampusConnect</h1>

        <div className="flex-1 mx-8 md:mx-16 max-w-md relative">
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
                  onClick={() => {
                    navigate(`/user/${user.id}`); // Navigate to a user's profile page
                    setSearchQuery(''); // Clear search after navigation
                  }}
                >
                  <img
                    // Use the user's actual profile image from search results
                    src={user.profileImage || defaultAvatar}
                    alt="avatar"
                    className="w-8 h-8 rounded-full object-cover"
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

        <div className="flex items-center gap-5 text-2xl relative">
          <FiHome className="cursor-pointer" onClick={() => navigate('/')} />
          <FiMessageCircle className="cursor-pointer" />
          <FiPlus
            onClick={() => setIsPostModalOpen(true)}
            className="cursor-pointer text-3xl"
          />
          <FiCompass className="cursor-pointer" />
          <FiHeart className="cursor-pointer" />
          <FiUser className="cursor-pointer" onClick={() => navigate('/profile')} />

          <img
            // Use the logged-in user's actual profile image
            src={currentUser?.profileImage || defaultAvatar}
            alt="profile"
            className="w-9 h-9 rounded-full object-cover border-2 border-gray-400 cursor-pointer"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          />

          {isDropdownOpen && (
            <div ref={dropdownRef}>
              <ProfileDropdown onClose={() => setIsDropdownOpen(false)} />
            </div>
          )}
        </div>
      </header>

      {isPostModalOpen && <CreatePost onClose={() => setIsPostModalOpen(false)} />}
    </>
  );
};

export default Header;