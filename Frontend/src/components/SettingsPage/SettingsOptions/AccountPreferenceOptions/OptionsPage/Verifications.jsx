import React from 'react';

const Verifications = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-start justify-end pt-[10vh] pr-[25vw]">
      <div className="bg-slate-800 text-white rounded-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto p-6 border border-slate-700 relative">
        {/* Close Button */}
        <button
          className="absolute top-2 right-4 text-gray-300 hover:text-white text-4xl"
          onClick={onClose}
        >
          ×
        </button>

        {/* Header */}
        <h2 className="text-2xl font-semibold mb-2">Verifications</h2>
        <p className="text-sm text-slate-300 mb-4">
          These are your verifications. You can delete them at any time.{' '}
          <span className="text-blue-400 underline cursor-pointer">Learn more about verifications.</span>
        </p>

        {/* Verification Card */}
        <div className="bg-slate-700/50 p-4 rounded border border-slate-600 mb-6">
          <h4 className="font-semibold text-white mb-1">Educational Institution</h4>
          <p className="text-sm mb-1">National Institute of Technology Silchar: Verified association using email</p>
          <p className="text-sm text-slate-300 mb-1">Email: aryans_ug_22@ei.nits.ac.in</p>
          <p className="text-sm text-slate-300 mb-4">Verification Date: 2024-04-13</p>
          <button className="border border-white px-4 py-1 rounded-full hover:bg-white hover:text-black transition">
            Delete
          </button>
        </div>

        {/* Email Settings Note */}
        <p className="text-sm text-slate-300">
          To manage your email addresses associated with your account, go to your{' '}
          <span className="text-blue-400 underline cursor-pointer">email settings.</span>
        </p>
      </div>
    </div>
  );
};

export default Verifications;
