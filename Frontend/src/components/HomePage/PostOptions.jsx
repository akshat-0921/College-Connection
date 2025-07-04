// import React, { useEffect, useRef, useState } from "react";
// import axios from "../api/axios";

// const PostOptions = ({ postId, isFavorited, onClose }) => {
//   const modalRef = useRef();
//   const [showReportModal, setShowReportModal] = useState(false);
//   const [reportReason, setReportReason] = useState("");

//   useEffect(() => {
//     const handleOutsideClick = (e) => {
//       if (modalRef.current && !modalRef.current.contains(e.target)) {
//         onClose();
//       }
//     };
//     document.addEventListener("mousedown", handleOutsideClick);
//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//     };
//   }, [onClose]);

//   const handleAddToFavorite = async () => {
//     try {
//       const res = await axios.post("/auth/add-favorite", { postId });
//       if (res.status === 201) {
//         alert("Successfully Added");
//         onClose();
//       }
//     } catch (err) {
//       if (err.response?.status === 409) {
//         console.warn("Already favorited");
//       } else if (err.response?.status === 403) {
//         console.warn("Post must be saved before favoriting");
//       } else {
//         console.error("Add to favorite failed:", err.message);
//       }
//     }
//   };

//   const handleRemoveFromFavorite = async () => {
//     try {
//       const res = await axios.delete("/auth/remove-favorite", {
//         data: { postId },
//       });
//       if (res.status === 200) {
//         alert("Successfully Removed");
//         onClose();
//       }
//     } catch (err) {
//       console.error("Remove from favorite failed:", err.message);
//     }
//   };

//   const handleReportSubmit = async () => {
//     if (!reportReason.trim()) return;

//     try {
//       const res = await axios.post("/auth/report", { postId, reason: reportReason });
//       if (res.status === 201) {
//         alert("Report submitted successfully.");
//         setShowReportModal(false);
//         onClose();
//       }
//     } catch (err) {
//       console.error("Report failed:", err.message);
//       alert("Failed to report post. Try again later.");
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
//       {/* Main options modal */}
//       <div
//         ref={modalRef}
//         className="bg-[#1e293b] rounded-md w-[85%] max-w-xs overflow-hidden"
//       >
//         <div className="divide-y divide-gray-700 text-white text-[13px]">
//           <div className="flex flex-col">
//             <button
//               onClick={
//                 isFavorited ? handleRemoveFromFavorite : handleAddToFavorite
//               }
//               className="px-4 py-2 hover:bg-gray-700 text-left"
//             >
//               {isFavorited ? "Remove from favorites" : "Add to favorites"}
//             </button>
//             <button className="px-4 py-2 hover:bg-gray-700 text-left">
//               Go to post
//             </button>
//             <button className="px-4 py-2 hover:bg-gray-700 text-left">
//               Copy link
//             </button>
//             <button className="px-4 py-2 hover:bg-gray-700 text-left">
//               About this account
//             </button>
//             <button
//               className="px-4 py-2 text-red-500 hover:bg-gray-700 text-left"
//               onClick={() => setShowReportModal(true)}
//             >
//               Report
//             </button>
//           </div>

//           <div>
//             <button
//               className="w-full px-4 py-2 hover:bg-gray-700 text-left"
//               onClick={onClose}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Report modal */}
//       {showReportModal && (
//         <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center">
//           <div className="bg-[#1e293b] rounded-md w-[90%] max-w-sm p-6">
//             <h2 className="text-white text-lg font-semibold mb-3">Report Post</h2>
//             <textarea
//               className="w-full p-3 rounded bg-gray-800 text-white text-sm focus:outline-none resize-none"
//               rows={4}
//               placeholder="Enter reason for reporting..."
//               value={reportReason}
//               onChange={(e) => setReportReason(e.target.value)}
//             />
//             <div className="mt-4 flex justify-end gap-2">
//               <button
//                 className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-500 text-sm"
//                 onClick={() => setShowReportModal(false)}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-sm"
//                 onClick={handleReportSubmit}
//               >
//                 Submit Report
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PostOptions;

import React, { useEffect, useRef, useState } from "react";
import axios from "../api/axios";

const PostOptions = ({ postId, isFavorited, onClose }) => {
  const modalRef = useRef();
  const reportRef = useRef();
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState("");

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        !modalRef.current?.contains(e.target) &&
        !reportRef.current?.contains(e.target)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [onClose]);

  const handleAddToFavorite = async () => {
    try {
      const res = await axios.post("/auth/add-favorite", { postId });
      if (res.status === 201) {
        alert("Successfully Added");
        onClose(); // Close and trigger parent refresh
      }
    } catch (err) {
      if (err.response?.status === 409) {
        console.warn("Already favorited");
      } else if (err.response?.status === 403) {
        console.warn("Post must be saved before favoriting");
      } else {
        console.error("Add to favorite failed:", err.message);
      }
    }
  };

  const handleRemoveFromFavorite = async () => {
    try {
      const res = await axios.delete("/auth/remove-favorite", {
        data: { postId },
      });
      if (res.status === 200) {
        alert("Successfully Removed");
        onClose(); // Close and trigger parent refresh
      }
    } catch (err) {
      console.error("Remove from favorite failed:", err.message);
    }
  };

  const handleReportSubmit = async () => {
    if (!reportReason.trim()) return;

    try {
      const res = await axios.post("/auth/report", {
        postId,
        reason: reportReason,
      });
      if (res.status === 201) {
        alert("Report submitted successfully.");
        setShowReportModal(false);
        onClose();
      }
    } catch (err) {
      console.error("Report failed:", err.message);
      alert("Failed to report post. Try again later.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
      {/* Main options modal */}
      <div
        ref={modalRef}
        className="bg-[#1e293b] rounded-md w-[85%] max-w-xs overflow-hidden"
      >
        <div className="divide-y divide-gray-700 text-white text-[13px]">
          <div className="flex flex-col">
            <button
              onClick={
                isFavorited ? handleRemoveFromFavorite : handleAddToFavorite
              }
              className="px-4 py-2 hover:bg-gray-700 text-left"
            >
              {isFavorited ? "Remove from favorites" : "Add to favorites"}
            </button>
            <button className="px-4 py-2 hover:bg-gray-700 text-left">
              Go to post
            </button>
            <button className="px-4 py-2 hover:bg-gray-700 text-left">
              Copy link
            </button>
            <button className="px-4 py-2 hover:bg-gray-700 text-left">
              About this account
            </button>
            <button
              className="px-4 py-2 text-red-500 hover:bg-gray-700 text-left"
              onClick={() => setShowReportModal(true)}
            >
              Report
            </button>
          </div>

          <div>
            <button
              className="w-full px-4 py-2 hover:bg-gray-700 text-left"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      {/* Report modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center">
          <div
            ref={reportRef}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1e293b] rounded-md w-[90%] max-w-sm p-6"
          >
            <h2 className="text-white text-lg font-semibold mb-3">
              Report Post
            </h2>
<textarea
  className="w-full p-3 rounded bg-gray-800 text-white text-sm focus:outline-none resize-none border border-gray-600 focus:border-gray-400"
  rows={4}
  placeholder="Enter reason for reporting..."
  value={reportReason}
  onChange={(e) => setReportReason(e.target.value)}
/>

            <div className="mt-4 flex justify-end gap-2">
              <button
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-500 text-sm"
                onClick={() => setShowReportModal(false)}
              >
                Cancel
              </button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-sm"
                onClick={handleReportSubmit}
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostOptions;
