import React, { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";
import Footer from "../GeneralComponents/Footer";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email) {
      setMessage("Please enter your email address.");
      return;
    }

    try {
      const res = await axios.post("/forgot-password", { email });
      setMessage("Password reset link sent to your email.");
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Error sending reset email.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a]">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md bg-white shadow-lg px-8 py-10 text-center space-y-6 rounded-md">
          <button
            className="text-[#5674bb] flex items-center mb-6 text-lg font-semibold"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft className="mr-2" />
            Back
          </button>

          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Forgot Password</h2>
            <p className="text-gray-600 mb-4">
              Enter your email address to receive a password reset link.
            </p>
          </div>

          <div className="space-y-4 text-left">
            <div>
              <label className="text-sm text-gray-700">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full mt-1 px-4 py-3 rounded-md bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#5674bb]"
              />
            </div>

            {message && (
              <p className={`text-sm text-center mt-2 ${message.includes("sent") ? "text-green-600" : "text-red-500"}`}>
                {message}
              </p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-3 rounded-lg font-semibold text-white bg-[#1e2b49] hover:bg-[#5174c4] transition"
          >
            Send Reset Link
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ForgetPassword;
