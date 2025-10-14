import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setAuthToken, setUserRole } from '../utils/auth';

const OAuthCallback = () => {
  const navigate = useNavigate();
  const [processed, setProcessed] = useState(false);

  useEffect(() => {
    if (processed) return; // Prevent multiple runs
    setProcessed(true);

    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const role = urlParams.get('role');
    const error = urlParams.get('error');

    if (error) {
      alert(`❌ OAuth login failed: ${decodeURIComponent(error)}`);
      navigate('/login');
      return;
    }

    console.log('OAuthCallback token:', token);
    console.log('OAuthCallback role:', role);

    if (token && role) {
      // Store token and role
      setAuthToken(token);
      setUserRole(role);

      // Navigate based on role
      const roleRoutes = {
        admin: '/admin',
        hod: '/hod-dashboard',
        staff: '/tutor-dashboard',
        tutor: '/tutor-dashboard',
        student: '/student-dashboard',
        parent: '/parent-dashboard',
        warden: '/warden-dashboard'
      };

      const redirectPath = roleRoutes[role];
      console.log('OAuthCallback redirectPath:', redirectPath);
      if (redirectPath) {
        // Use window.location.replace to prevent remounting OAuthCallback
        window.location.replace(redirectPath);
      } else {
        alert("❌ Unknown role. Please contact administrator.");
        window.location.replace('/login');
      }
    } else {
      // Check if token and role exist in localStorage
      const storedToken = localStorage.getItem('token');
      const storedRole = localStorage.getItem('userRole');
      if (storedToken && storedRole) {
        // Already authenticated, navigate to dashboard
        const roleRoutes = {
          admin: '/admin',
          hod: '/hod-dashboard',
          staff: '/tutor-dashboard',
          tutor: '/tutor-dashboard',
          student: '/student-dashboard',
          parent: '/parent-dashboard',
          warden: '/warden-dashboard'
        };
        const redirectPath = roleRoutes[storedRole];
        if (redirectPath) {
          window.location.replace(redirectPath);
          return;
        }
      }
      alert("❌ OAuth login failed. Please try again.");
      window.location.replace('/login');
    }
  }, [navigate, processed]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-800 mx-auto"></div>
        <p className="mt-4 text-lg text-gray-600">Completing login...</p>
      </div>
    </div>
  );
};

export default OAuthCallback;
