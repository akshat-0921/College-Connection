import React from 'react';

const Email = ({ onClose }) => {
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
        <h2 className="text-2xl font-bold mb-2">Email addresses</h2>
        <p className="text-base mb-6">Emails you've added</p>

        {/* Primary Email with Edit Button */}
        <p className="text-sm text-slate-400 font-semibold mb-1">Primary email</p>
        <div className="flex items-center justify-between mb-6">
          <p className="text-white text-sm">jayabhardwaz1@gmail.com</p>
        </div>

        {/* Footer Note */}
        <p className="mt-6 text-sm text-slate-400">
          If you have a verification (e.g. verified work email), you can manage it in your{' '}
          <a href="#" className="text-blue-400 underline">Verifications</a>.
        </p>
      </div>
    </div>
  );
};

export default Email;
