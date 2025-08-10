import React, { useState } from 'react';

const DarkMode = ({ onClose }) => {
  const [selected, setSelected] = useState('off');

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center px-4">
      <div className="relative bg-slate-800 text-white rounded-lg w-full max-w-xl max-h-[80vh] overflow-y-auto p-6 border border-slate-700">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-300 hover:text-white text-3xl font-bold focus:outline-none"
        >
          &times;
        </button>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-2">Dark mode</h2>
        <p className="text-sm text-slate-300 mb-6">
          Choose how your ClassLoop experience looks for this device.
        </p>

        {/* Options */}
        <div className="space-y-4">
          {['device', 'on', 'off'].map((mode) => (
            <label
              key={mode}
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => setSelected(mode)}
            >
              <div
                className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${
                  selected === mode ? 'border-green-500' : 'border-gray-500'
                }`}
              >
                {selected === mode && (
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                )}
              </div>
              <span className="capitalize text-white">
                {mode === 'device'
                  ? 'Device settings'
                  : mode === 'on'
                  ? 'Always on'
                  : 'Always off'}
              </span>
            </label>
          ))}
        </div>

        {/* Footer */}
        <p className="mt-6 text-sm text-slate-400">
          If you choose Device settings, this app will use the mode that’s already selected in this device’s settings.
        </p>
      </div>
    </div>
  );
};

export default DarkMode;
