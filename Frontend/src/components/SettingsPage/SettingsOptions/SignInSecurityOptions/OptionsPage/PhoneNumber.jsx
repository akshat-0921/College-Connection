// src/pages/OptionsPage/PhoneNumber.jsx
import React from 'react';

const PhoneNumber = ({ onClose }) => {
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
        <h2 className="text-2xl font-bold mb-2">Phone numbers</h2>
        <p className="text-base mb-6">Phone numbers you've added</p>

        {/* Primary Number with Edit Button */}
        <p className="text-sm text-slate-400 font-semibold mb-1">Primary phone number</p>
        <div className="flex items-center justify-between mb-6">
          <p className="text-white text-sm">+91 9876543210</p>
          <button className="border border-blue-500 text-blue-500 hover:bg-blue-600 hover:text-white font-semibold px-4 py-1 rounded text-sm">
            Edit
          </button>
        </div>

        {/* Footer Note */}
        <p className="mt-6 text-sm text-slate-400">
          You can add or update your phone numbers used for two-step verification and alerts.
        </p>
      </div>
    </div>
  );
};

export default PhoneNumber;
