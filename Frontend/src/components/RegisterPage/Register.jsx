import React, { useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    email: '',
    password: '',
    department: '',
    scholarId: '',
    job: '',
    dob: { day: '', month: '', year: '' },
    gender: '',
    role: 'STUDENT',
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (['day', 'month', 'year'].includes(name)) {
      setFormData(prev => ({
        ...prev,
        dob: { ...prev.dob, [name]: value },
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/auth/sendotp', { email: formData.email });
      setOtpSent(true);
      alert('OTP sent to email.');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error sending OTP');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const dobStr = `${formData.dob.year}-${formData.dob.month}-${formData.dob.day}`;
      const payload = {
        name: `${formData.firstName} ${formData.surname}`,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        department: formData.department,
        dob: dobStr,
        gender: formData.gender,
        scholarId: formData.role === "STUDENT" ? formData.scholarId : null,
        job: formData.role === "PROFESSOR" ? formData.job : null,
        otp,
      };

      const res = await axios.post('/auth/signup', payload, { withCredentials: true });

      loginUser(res.data.user);
      navigate('/home');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error signing up');
    }
  };

  return (
    <div className="w-full bg-[#1e293b] p-6 rounded-lg shadow-lg max-w-md">
      <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
      <p className="text-gray-300 mb-6">It's quick and easy.</p>

      <form className="space-y-4" onSubmit={otpSent ? handleSignup : handleSendOtp}>

        {/* Role Selector */}
        <div>
          <label className="block text-sm text-gray-300 mb-1">Register as</label>
          <select name="role" value={formData.role} onChange={handleChange}
            className="w-full px-4 py-3 rounded-md bg-[#334155] text-white">
            <option value="STUDENT">Student</option>
            <option value="PROFESSOR">Professor</option>
          </select>
        </div>

        <div className="flex gap-4">
          <input name="firstName" value={formData.firstName} onChange={handleChange} type="text" placeholder="First name" className="w-1/2 px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
          <input name="surname" value={formData.surname} onChange={handleChange} type="text" placeholder="Surname" className="w-1/2 px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
        </div>

        <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Email address" className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" required />

        <input name="password" value={formData.password} onChange={handleChange} type="password" placeholder="New password" className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" required />

        <div>
          <label className="block text-sm text-gray-300 mb-1">Department</label>
          <select name="department" value={formData.department} onChange={handleChange}
            className="w-full px-4 py-3 rounded-md bg-[#334155] text-white">
            <option>Select Department</option>
            <option>ECE</option>
            <option>CSE</option>
          </select>
        </div>

        {formData.role === "STUDENT" && (
          <div>
            <label className="block text-sm text-gray-300 mb-1">Scholar ID</label>
            <input name="scholarId" value={formData.scholarId} onChange={handleChange} type="text" placeholder="Scholar ID" className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
          </div>
        )}

        {formData.role === "PROFESSOR" && (
          <div>
            <label className="block text-sm text-gray-300 mb-1">Job Title</label>
            <input name="job" value={formData.job} onChange={handleChange} type="text" placeholder="Job Title" className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
          </div>
        )}

        <div>
          <label className="block text-sm text-gray-300 mb-1">Date of Birth</label>
          <div className="flex gap-4">
            <input name="day" value={formData.dob.day} onChange={handleChange} type="number" placeholder="Day" className="w-1/3 px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
            <input name="month" value={formData.dob.month} onChange={handleChange} type="number" placeholder="Month" className="w-1/3 px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
            <input name="year" value={formData.dob.year} onChange={handleChange} type="number" placeholder="Year" className="w-1/3 px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Gender</label>
          <div className="flex gap-4">
            {['Female', 'Male', 'Other'].map(option => (
              <label key={option} className="flex items-center gap-2 text-white">
                <input type="radio" name="gender" value={option} checked={formData.gender === option} onChange={handleChange} /> {option}
              </label>
            ))}
          </div>
        </div>

        {otpSent && (
          <input name="otp" value={otp} onChange={(e) => setOtp(e.target.value)} type="text" placeholder="Enter OTP" className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400" required />
        )}

        <button type="submit" className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-md font-semibold text-white">
          {otpSent ? 'Verify OTP & Sign Up' : 'Send OTP'}
        </button>
      </form>
    </div>
  );
};

export default Register;
