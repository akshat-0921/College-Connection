import React, { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import Footer from "../GeneralComponents/Footer";

const ForgetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!newPassword || !confirmPassword) {
      setMessage("Please fill in both fields.");
    } else if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match.");
    } else {
      setMessage("Password reset successful.");
      // Submit new password to backend
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a]">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md bg-white shadow-lg px-8 py-10 text-center space-y-6 rounded-md">
          <button
            className="text-[#5674bb] flex items-center mb-6 text-lg font-semibold"
            onClick={() => console.log("Back pressed")}
          >
            <FaArrowLeft className="mr-2" />
            Back
          </button>

          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Reset Your Password</h2>
          </div>

          <div className="space-y-4 text-left">
            <div>
              <label className="text-sm text-gray-700">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full mt-1 px-4 py-3 rounded-md bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#5674bb]"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full mt-1 px-4 py-3 rounded-md bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#5674bb]"
              />
            </div>

            {message && (
              <p className="text-sm text-center mt-2 text-red-500">{message}</p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-3 rounded-lg font-semibold text-white bg-[#1e2b49] hover:bg-[#5174c4] transition"
          >
            Continue
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ForgetPassword;
