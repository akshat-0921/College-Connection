// src/components/Modals/HibernateAccount.jsx
import React from 'react';

const HibernateAccount = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-start justify-center pt-[10vh] px-4">
      <div className="relative bg-slate-800 text-white rounded-lg w-full max-w-3xl max-h-[80vh] overflow-y-auto p-6 border border-slate-700">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-300 hover:text-white text-3xl font-bold focus:outline-none"
        >
          &times;
        </button>

        {/* Header */}
        <h2 className="text-2xl font-bold mb-2">Hibernate account</h2>
        <p className="text-sm text-slate-300 mb-6">
          Hibernating your account deactivates it temporarily. You can reactivate it anytime after 24 hours by logging back in.
          <a href="#" className="text-blue-400 underline ml-1">Learn more</a>
        </p>

        {/* Section 1 */}
        <h3 className="text-lg font-semibold mb-2">What happens to your profile and previous activity on ClassLoop</h3>
        <ul className="list-disc list-inside text-sm text-slate-300 mb-6 space-y-1">
          <li>Your profile won’t be visible to anyone, including your connections.</li>
          <li>Your previous activity will remain intact, but your profile photo and name will be removed from it.</li>
          <li>Others won’t be able to find or message you.</li>
        </ul>

        {/* Buttons */}
        <div className="flex space-x-4 mt-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold">
            Hibernate
          </button>
          <button className="text-blue-400 hover:underline px-4 py-2" onClick={onClose}>
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default HibernateAccount;
