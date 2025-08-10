// src/pages/OptionsPage/Password.jsx
import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Password = ({ onClose }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-start justify-center pt-[10vh] px-4">
      <div className="relative bg-slate-800 text-white rounded-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto p-6 border border-slate-700 translate-x-14">
        {/* Close Button */}
        <button
          className="absolute top-2 right-4 text-gray-300 hover:text-white text-3xl"
          onClick={onClose}
        >
          ×
        </button>

        {/* Header */}
        <h2 className="text-2xl font-bold mb-2">Password</h2>
        <p className="text-base mb-6">Manage your ClassLoop password</p>

        {/* Current Password */}
        <p className="text-sm text-slate-400 font-semibold mb-1">Current password</p>
        <div className="flex items-center justify-between mb-6 bg-slate-700 rounded px-3 py-2">
          <input
            type={showPassword ? 'text' : 'password'}
            value="mypassword123"
            readOnly
            className="bg-transparent text-white w-full outline-none"
          />
          <button onClick={() => setShowPassword(!showPassword)} className="ml-2">
            {showPassword ? (
              <EyeOff size={20} className="text-gray-400 hover:text-white" />
            ) : (
              <Eye size={20} className="text-gray-400 hover:text-white" />
            )}
          </button>
        </div>

        {/* Change Password */}
        <div className="flex justify-end">
          <button className="border border-blue-500 text-blue-500 hover:bg-blue-600 hover:text-white font-semibold px-4 py-2 rounded">
            Change password
          </button>
        </div>

        {/* Info */}
        <p className="mt-6 text-sm text-slate-400">
          Make sure your password is strong and unique. You’ll be asked to enter your current password before changing it.
        </p>
      </div>
    </div>
  );
};

export default Password;
