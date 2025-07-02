// Register.js
import React from 'react';

const Register = () => {
  return (
    <div className="w-full bg-[#1e293b] p-6 rounded-lg shadow-lg max-w-md">
      <h2 className="text-2xl font-bold mb-4">Sign Up as Student</h2>
      <p className="text-gray-300 mb-6">It's quick and easy.</p>

      <form className="space-y-4">
        <div className="flex gap-4">
          <input type="text" placeholder="First name" className="w-1/2 px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
          <input type="text" placeholder="Surname" className="w-1/2 px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
        </div>

        <input type="email" placeholder="Mobile number or email address" className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
        <input type="password" placeholder="New password" className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />

        <div>
          <label className="block text-sm text-gray-300 mb-1">Department</label>
          <select className="w-full px-4 py-3 rounded-md bg-[#334155] text-white">
            <option>Select Department</option>
            <option>ECE</option>
            <option>CSE</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Scholar ID</label>
          <input type="text" placeholder="Scholar ID" className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Date of Birth</label>
          <div className="flex gap-4">
            <select className="w-1/3 px-4 py-3 rounded-md bg-[#334155] text-white">
              <option>Day</option>
            </select>
            <select className="w-1/3 px-4 py-3 rounded-md bg-[#334155] text-white">
              <option>Month</option>
            </select>
            <select className="w-1/3 px-4 py-3 rounded-md bg-[#334155] text-white">
              <option>Year</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Gender</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-white">
              <input type="radio" name="gender" /> Female
            </label>
            <label className="flex items-center gap-2 text-white">
              <input type="radio" name="gender" /> Male
            </label>
            <label className="flex items-center gap-2 text-white">
              <input type="radio" name="gender" /> Other
            </label>
          </div>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed">
          By clicking Sign Up, you agree to our <span className="text-blue-400">Terms</span>, <span className="text-blue-400">Privacy Policy</span> and <span className="text-blue-400">Cookies Policy</span>.
        </p>

        <button className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-md font-semibold text-white">
          Sign Up as Student
        </button>
      </form>
    </div>
  );
};

export default Register;
