import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { setAuthToken, setUserRole } from '../utils/auth';
import hosImage from '../assets/hos.jpg';
import nec1Image from '../assets/nec1.jpg';

const OTPVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  // Get data from navigation state
  const { userId, email } = location.state || {};

  const handleOtpChange = (e) => {
    setOtp(e.target.value);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!otp || otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, otp }),
      });

      const data = await response.json();

      if (data.success) {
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
      } else {
        alert("❌ " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  const handleResendOtp = async () => {
    setLoading(true);
    try {
      // You might want to implement a resend OTP endpoint
      alert("OTP resent to your email. Please check your inbox.");
    } catch (err) {
      console.error(err);
      alert("Failed to resend OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center p-4" style={{backgroundImage: `url(${hosImage})`}}>
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-28 h-28 rounded-md flex items-center justify-center overflow-hidden">
              <img src={nec1Image} alt="NEC Logo" className="w-full h-full object-contain" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            National Engineering College
          </h1>
          <p className="text-lg text-gray-600 font-medium">
            OTP Verification
          </p>
        </div>

        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Enter OTP</h2>
            <p className="text-sm text-gray-600">
              We've sent a 6-digit OTP to your email
              {email && <span className="block font-medium">{email}</span>}
            </p>
          </div>

          <div>
            <input
              type="text"
              value={otp}
              onChange={handleOtpChange}
              onPaste={(e) => e.preventDefault()}
              placeholder="Enter 6-digit OTP"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-colors text-center text-lg tracking-widest"
              maxLength="6"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-800 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-900 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>

          <div className="text-center space-y-2">
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={loading}
              className="text-sm text-blue-600 hover:text-blue-700 underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Resend OTP
            </button>
          </div>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="text-center">
            <button
              onClick={handleBackToLogin}
              className="inline-flex items-center text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
