import React, { useState, useRef, useEffect } from "react";
import { FiChevronUp } from "react-icons/fi";

const dummyPosts = [
  {
    id: 1,
    user: "nature_photographer",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    image: "https://source.unsplash.com/800x500/?mountains",
    likes: 1234,
    caption: "Beautiful sunset at the mountains 🌄 #nature #photography",
    time: "2 hours ago",
  },
  {
    id: 2,
    user: "city_explorer",
    avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    image: "https://source.unsplash.com/800x500/?city,night",
    likes: 842,
    caption: "City lights at night ✨ #urban #lights",
    time: "4 hours ago",
  },
];

const Body = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const dropdownRef = useRef(null);

  const filterOptions = ["All", "Students", "Teachers", "My Groups", "Branch"];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setFilterOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleFilterSelect = (option) => {
    setSelectedFilter(option);
    setFilterOpen(false);
  };
  return (
    <div className="bg-[#0f172a] min-h-screen text-white px-12 py-6">
      <div className="w-full flex flex-col lg:flex-row gap-8">
        {/* Left Section */}
        <div className="w-full lg:flex-1">
          {/* Stories */}
          <div className="bg-[#1e293b] p-4 rounded-lg mb-6 flex overflow-x-auto gap-6">
            {[
              "Your story",
              "john_doe",
              "jane_smith",
              "travel_blog",
              "food_lover",
              "tech_news",
              "art_gallery",
            ].map((user, idx) => (
              <div key={idx} className="flex flex-col items-center text-xs">
                <img
                  src={`https://randomuser.me/api/portraits/${
                    idx % 2 === 0 ? "men" : "women"
                  }/${20 + idx}.jpg`}
                  className="w-14 h-14 rounded-full border-2 border-pink-500 p-1"
                  alt="story"
                />
                <span className="mt-1">{user}</span>
              </div>
            ))}
          </div>

          {/* Filter */}
          <div className="flex justify-end mb-4">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="bg-[#1e293b] text-white px-4 py-2 rounded-md border border-gray-600 flex items-center gap-2"
              >
                Filter: {selectedFilter}
                <FiChevronUp
                  className={`${
                    filterOpen ? "rotate-0" : "rotate-180"
                  } transition-transform duration-200`}
                />
              </button>

              {filterOpen && (
                <div className="absolute right-0 top-full mt-1 bg-[#1e293b] border border-gray-600 rounded-md shadow-lg z-10 min-w-[140px]">
                  {filterOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleFilterSelect(option)}
                      className="block w-full text-left px-4 py-3 text-white hover:bg-[#334155] first:rounded-t-md last:rounded-b-md"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Posts */}
          {dummyPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[#1e293b] rounded-lg mb-6 overflow-hidden shadow"
            >
              <div className="flex items-center gap-3 p-4">
                <img
                  src={post.avatar}
                  alt="avatar"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <p className="font-semibold">{post.user}</p>
                <div className="ml-auto text-xl cursor-pointer">•••</div>
              </div>

              <img
                src={post.image}
                alt="post"
                className="w-full h-[400px] object-cover"
              />

              <div className="p-4">
                <div className="flex gap-4 text-xl mb-2">
                  <span>🤍</span>
                  <span>💬</span>
                  <span>📤</span>
                </div>
                <p className="font-semibold">{post.likes} likes</p>
                <p className="mt-1">
                  <span className="font-semibold">{post.user} </span>
                  {post.caption}
                </p>
                <p className="text-sm text-gray-400 mt-1">{post.time}</p>
                <input
                  className="mt-3 w-full bg-transparent border-t border-gray-600 pt-2 outline-none text-sm"
                  placeholder="Add a comment…"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              className="w-12 h-12 rounded-full"
              alt="profile"
            />
            <div>
              <p className="font-semibold">your_username</p>
              <p className="text-sm text-gray-400">Your Name</p>
            </div>
          </div>

          <div className="bg-[#1e293b] p-4 rounded-lg">
            <div className="flex justify-between items-center mb-3">
              <p className="font-semibold text-lg">Latest Notices</p>
              <p className="text-sm text-gray-400 cursor-pointer">See All</p>
            </div>

            {/* Activity list with proper spacing */}
            <div className="text-sm space-y-3">
              {[
                {
                  name: "john_doe",
                  img: "https://randomuser.me/api/portraits/men/31.jpg",
                  msg: "liked your photo",
                  time: "2m",
                },
                {
                  name: "jane_smith",
                  img: "",
                  msg: "started following you",
                  time: "5m",
                },
                {
                  name: "travel_blog",
                  img: "https://randomuser.me/api/portraits/men/51.jpg",
                  msg: "commented on your post",
                  time: "1h",
                },
                {
                  name: "photo_junkie",
                  img: "https://randomuser.me/api/portraits/women/29.jpg",
                  msg: "liked your story",
                  time: "3h",
                },
                {
                  name: "tech_guru",
                  img: "https://randomuser.me/api/portraits/women/24.jpg",
                  msg: "shared your reel",
                  time: "8h",
                },
              ].map((note, i) => (
                <div key={i} className="flex items-start gap-3">
                  {note.img ? (
                    <img
                      src={note.img}
                      className="w-8 h-8 rounded-full"
                      alt=""
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-semibold">
                      {note.name[0].toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p>
                      <span className="font-semibold">{note.name} </span>
                      {note.msg}
                    </p>
                    <span className="text-xs text-gray-400">{note.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
