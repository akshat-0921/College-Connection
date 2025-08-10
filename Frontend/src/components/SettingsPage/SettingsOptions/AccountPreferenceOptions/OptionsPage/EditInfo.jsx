// src/components/Modals/EditIntroModal.jsx
import React from 'react';

const EditInfo = ({ onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-start justify-center pt-[10vh] px-4">
            <div className="bg-slate-800 text-white rounded-lg w-full max-w-3xl max-h-[80vh] overflow-y-auto p-6 border border-slate-700 relative">
                {/* Close Button */}
                <button
                    className="absolute top-3 right-4 text-3xl text-gray-400 hover:text-white font-extrabold"
                    onClick={onClose}
                >
                    ×
                </button><button
                    className="absolute top-3 right-4 text-3xl text-gray-400 hover:text-white font-extrabold"
                    onClick={onClose}
                >
                    ×
                </button>
                {/* Title */}
                <h2 className="text-2xl font-semibold mb-4">Edit Intro</h2>

                {/* Form */}
                <div className="space-y-4 pr-2">
                    <div>
                        <label className="block mb-1 text-sm">First Name *</label>
                        <input className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white" defaultValue="ARYAN" />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Last Name *</label>
                        <input className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white" defaultValue="SARTHAK" />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Additional Name</label>
                        <input className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white" placeholder="Optional" />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Pronouns</label>
                        <select className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white">
                            <option value="">Select...</option>
                            <option value="he/him">He/Him</option>
                            <option value="she/her">She/Her</option>
                            <option value="they/them">They/Them</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Headline *</label>
                        <textarea
                            className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white"
                            rows={3}
                            defaultValue="Student at NIT SILCHAR || Pupil (1265)@Codeforces"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Position</label>
                        <input
                            className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white"
                            placeholder="e.g. Intern, SDE, Web Developer"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Department *</label>
                        <select className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white">
                            <option value="">Select Department</option>
                            <option value="cse">Computer Science</option>
                            <option value="ece">Electronics & Communication</option>
                            <option value="eee">Electrical Engineering</option>
                            <option value="mech">Mechanical Engineering</option>
                            <option value="civil">Civil Engineering</option>
                            <option value="chemical">Chemical Engineering</option>
                            <option value="bio">Biotechnology</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Education</label>
                        <input className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white" defaultValue="NIT Silchar" />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Location</label>
                        <input className="w-full p-2 rounded bg-slate-700 border border-slate-600 text-white" defaultValue="India" />
                    </div>

                    {/* Save Button */}
                    <div className="flex justify-end mt-6">
                        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white font-semibold">
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditInfo;
