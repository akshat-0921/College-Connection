// src/components/Modals/DemographicInfoModal.jsx
import React from 'react';

const DemographicInfo = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-start justify-center pt-[10vh] px-4">
      <div className="bg-slate-800 text-white rounded-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto p-6 border border-slate-700 relative">
        {/* Close Button */}
        <button
          className="absolute top-2 right-4 text-gray-300 hover:text-white text-3xl"
          onClick={onClose}
        >
          ×
        </button>

        {/* Header */}
        <h2 className="text-2xl font-semibold mb-2">Demographic info</h2>
        <p className="text-sm text-slate-300 mb-4">
          Here’s the information you’ve provided about yourself. This will not be displayed on your profile.
        </p>
        <button className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-3 py-1 rounded mb-6">
          Remove
        </button>

        {/* Gender */}
        <div className="mb-4">
          <label className="block text-sm mb-1 font-medium">Gender</label>
          <span className="text-xs text-slate-300 block mb-1">Select your gender identity</span>
          <select className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white">
            <option>Select</option>
            <option>Man</option>
            <option>Woman</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </select>
        </div>

        {/* Disability */}
        <div className="mb-6">
          <label className="block text-sm mb-1 font-medium">Disability</label>
          <span className="text-xs text-slate-300 block mb-1">
            Do you have a disability that substantially limits a major life activity, or a history of a disability?
          </span>
          <select className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white">
            <option>Select</option>
            <option>Yes</option>
            <option>No</option>
            <option>Prefer not to say</option>
          </select>
        </div>

        {/* Footer Note */}
        <div className="bg-slate-700/50 p-4 rounded text-sm text-slate-300 mb-4">
          <strong className="text-white">How ClassLoop uses this data:</strong><br />
          Your demographic data will not be shown on your profile. It will be used to provide aggregated workforce and salary insights, personalize your content, and help employers reach a diverse talent pool. 
          <a href="#" className="text-blue-400 underline ml-1">Learn more</a>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold">
            Agree and save
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemographicInfo;
