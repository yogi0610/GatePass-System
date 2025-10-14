import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { setAuthToken, setUserRole } from '../utils/auth';
import hosImage from '../assets/hos.jpg';
import nec1Image from '../assets/nec1.jpg';

const LoginPage = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('student');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const payload = {
      role: selectedRole,
      email: formData.email,
      password: formData.password
    };

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        if (data.requiresOTP) {
          alert("✅ " + data.message);
          // Navigate to OTP verification page with user data
          navigate('/otp-verification', {
            state: {
              userId: data.userId,
              email: formData.email
            }
          });
        } else {
          alert("✅ " + data.message);
          console.log("User details:", data.user);

          // Store token and role
          setAuthToken(data.token);
          setUserRole(data.user.role);

          // Navigate based on role
          const roleRoutes = {
            admin: '/admin',
            hod: '/hod-dashboard',
            staff: '/tutor-dashboard',
            student: '/student-dashboard',
            parent: '/parent-dashboard',
            warden: '/warden-dashboard'
          };

          const redirectPath = roleRoutes[data.user.role];
          if (redirectPath) {
            navigate(redirectPath);
          } else {
            alert("❌ Unknown role. Please contact administrator.");
          }
        }
      } else {
        alert("❌ " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Server error. Try again later.");
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="h-screen bg-cover bg-center flex items-center justify-center p-2 md:p-4 overflow-hidden" style={{backgroundImage: `url(${hosImage})`}}>
      <div className="bg-white/50 backdrop-blur-md rounded-xl shadow-lg p-4 md:p-6 w-full max-w-lg">
        <div className="text-center mb-4">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-md flex items-center justify-center overflow-hidden">
              <img src={nec1Image} alt="NEC Logo" className="w-full h-full object-contain" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            National Engineering College
          </h1>
          <p className="text-lg text-gray-600 font-medium">
            Gatepass System Login
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select User Role
          </label>
          <select
            name="role"
            value={selectedRole}
            onChange={(e) => {
              setSelectedRole(e.target.value);
              setFormData({ email: '', password: '' });
            }}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-colors"
          >
            <option value="admin">Admin</option>
            <option value="hod">HOD</option>
            <option value="staff">Tutor</option>
            <option value="student">Student</option>
            <option value="parent">Parent</option>
            <option value="warden">Warden</option>
          </select>
        </div>

        {/*
        OTP verification is now handled in a separate OTPVerification component.
        Redirect to that component on OTP required.
        */}
        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >
          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-colors"
              required
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              onPaste={(e) => e.preventDefault()}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-800 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-900 transition-colors duration-200"
          >
            Login
          </button>
        </form>

        <div className="mt-2">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-base">
              <span className="px-2 bg-white text-gray-500">Or</span>
            </div>
          </div>
        </div>

        <div className="mt-2 pt-0 text-center">
          <button
            onClick={() => window.location.href = "/api/auth/google"}
            className="w-full bg-blue-800 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-900 transition-colors flex items-center justify-center shadow-lg"
          >
            <div className="bg-white rounded-sm p-1 mr-3 flex-shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
            Sign in with Google
          </button>
        </div>

        <div className="text-center mt-2">
          <button
            onClick={() => navigate('/forgot-password')}
            className="text-sm text-blue-600 hover:text-blue-700 underline"
          >
            Forgot Password?
          </button>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="text-center space-y-2">
            <button
              onClick={handleBackToHome}
              className="inline-flex items-center text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Home
            </button>
            <div className="text-xs text-gray-500 space-y-1">
              <p>Phone: 04632-222502, 230227 | Email: principal@nec.edu.in</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
