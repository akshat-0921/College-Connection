import React, { useRef, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import Footer from "../GeneralComponents/Footer";

const Otp = () => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [isComplete, setIsComplete] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const inputsRef = useRef([]);
  const email = "123@xyz.com";

  const handleChange = (el, idx) => {
    const val = el.value.replace(/[^0-9]/g, "");
    if (!val) return;

    const updatedOtp = [...otp];
    updatedOtp[idx] = val;
    setOtp(updatedOtp);
    setIsComplete(updatedOtp.every((digit) => digit !== ""));

    if (val && idx < 5) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace") {
      const updatedOtp = [...otp];
      if (otp[idx]) {
        updatedOtp[idx] = "";
        setOtp(updatedOtp);
        setIsComplete(updatedOtp.every((digit) => digit !== ""));
      } else if (idx > 0) {
        inputsRef.current[idx - 1]?.focus();
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("Text").slice(0, 6);
    const digits = pasted.split("").filter((char) => /[0-9]/.test(char));

    const updatedOtp = new Array(6).fill("");
    for (let i = 0; i < digits.length; i++) {
      updatedOtp[i] = digits[i];
    }

    setOtp(updatedOtp);
    setIsComplete(updatedOtp.every((digit) => digit !== ""));

    const nextEmptyIndex = updatedOtp.findIndex((val) => val === "");
    if (nextEmptyIndex !== -1) {
      inputsRef.current[nextEmptyIndex]?.focus();
    } else {
      inputsRef.current[5]?.blur();
    }
  };

  const handleResend = () => {
    setMessage({ text: "OTP has been resent to your email.", type: "success" });
  };

  const handleSubmit = () => {
    setMessage({ text: "OTP verified successfully!", type: "success" });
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
            <h2 className="text-2xl font-bold mb-2">Verify your Email Address</h2>
            <p className="text-gray-600">
              Enter the OTP sent to <span className="font-semibold">{email}</span>
            </p>
          </div>

          <div className="flex justify-center gap-2">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => (inputsRef.current[idx] = el)}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e.target, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                onPaste={idx === 0 ? handlePaste : undefined}
                className="w-12 h-14 text-center text-2xl border border-gray-300 rounded-md focus:outline-none focus:border-sky-400"
              />
            ))}
          </div>

          {message.text && (
            <p className={`text-sm font-medium ${message.type === "success" ? "text-green-600" : "text-red-600"}`}>
              {message.text}
            </p>
          )}

          <p className="text-sm text-gray-700">
            Didn’t receive OTP?{" "}
            <button
              onClick={handleResend}
              className="text-[#5674bb] font-medium hover:underline"
            >
              Resend OTP
            </button>
          </p>

          <button
            onClick={handleSubmit}
            disabled={!isComplete}
            className={`w-full py-3 rounded-lg font-semibold transition ${
              isComplete
                ? "bg-[#1e2b49] text-white hover:bg-[#5174c4]"
                : "bg-[#5674bb] text-white cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Otp;
