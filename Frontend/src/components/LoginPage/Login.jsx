import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from '../api/axios';
import Register from '../RegisterPage/Register';

const Login = () => {
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('Student');
  const [showRegister, setShowRegister] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleNavigate= () =>{
    navigate('/forget-password');
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        email: formData.email,
        password: formData.password,
        role: activeTab.toUpperCase(), // "STUDENT" or "Professor"
      };

      const res = await axios.post('/auth/login', payload);

      loginUser(res.data.user);
      console.log(res.data.user);
      navigate('/home');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Login error');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col justify-between px-4 relative">
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl gap-12 mx-auto py-12">
        {/* Left Section */}
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl font-extrabold text-blue-500">EduConnect</h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            Connect with your educational community.<br />
            Learn, teach, and grow together.
          </p>
        </div>

        {/* Right Section */}
        <div className="flex-1 max-w-md w-full flex flex-col items-center">
          {/* Toggle Buttons */}
          <div className="relative w-52 h-10 bg-[#334155] rounded-md mb-4 overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full w-1/2 bg-blue-600 rounded-md transition-transform duration-300 ease-in-out"
              style={{
                transform: activeTab === 'Professor' ? 'translateX(100%)' : 'translateX(0%)',
              }}
            ></div>

            <div className="flex w-full h-full relative z-10 font-medium text-sm">
              <button
                onClick={() => setActiveTab('Student')}
                className={`w-1/2 flex items-center justify-center transition-colors ${activeTab === 'Student' ? 'text-white' : 'text-gray-300'}`}
              >
                Student
              </button>
              <button
                onClick={() => setActiveTab('Professor')}
                className={`w-1/2 flex items-center justify-center transition-colors ${activeTab === 'Professor' ? 'text-white' : 'text-gray-300'}`}
              >
                Professor
              </button>
            </div>
          </div>

          {/* Login Box */}
          <div className="w-full bg-[#1e293b] p-6 rounded-lg shadow-lg z-0 relative">
            <h2 className="text-xl font-semibold text-center mb-4">
              {activeTab} Login
            </h2>

            <form className="space-y-4" onSubmit={handleLogin}>
              <input
                name="email"
                type="text"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-md bg-[#334155] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 transition-colors py-3 rounded-md font-semibold"
              >
                Log in as {activeTab}
              </button>
            </form>

            <div className="text-center mt-3">
              <button className="text-sm text-blue-400 hover:underline" onClick={handleNavigate}>
                Forgotten password?
              </button>
            </div>

            <hr className="my-5 border-gray-600" />

            <button
              className="w-full bg-green-600 hover:bg-green-700 transition-colors py-3 rounded-md font-semibold text-white"
              onClick={() => setShowRegister(true)}
            >
              Create new account
            </button>

            <div className="text-center mt-6 text-sm text-gray-400">
              <span className="font-semibold text-white">Create a Page</span> for your institution or educational organization.
            </div>
          </div>
        </div>
      </div>

      {/* Register Overlay */}
      {showRegister && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50 px-4">
          <div className="w-full max-w-md max-h-screen overflow-y-auto rounded-lg">
            <div className="relative">
              <button
                onClick={() => setShowRegister(false)}
                className="absolute right-2 top-2 text-gray-300 text-xl font-bold z-50"
              >
                ✕
              </button>
              <Register />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
