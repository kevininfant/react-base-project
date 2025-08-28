// src/pages/DashboardPage.jsx
import React from 'react';
import { useAuth } from './contexts/AuthContext'; // Import useAuth to get user info and logout function

const DashboardPage = () => {
  const { user, logout, loading } = useAuth(); // Consume user data, logout function, and loading state

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <p className="text-lg text-gray-700 mb-4">
        Welcome, <span className="font-semibold">{user?.email || 'Guest'}</span>!
      </p>
      <p className="text-sm text-gray-600 mb-6">
        Your User ID: <span className="font-mono bg-gray-100 p-1 rounded break-all">{user?.uid || 'N/A'}</span>
      </p>
      <button
        className="btn bg-red-500 hover:bg-red-600"
        onClick={logout}
        disabled={loading} // Disable button while auth operations are in progress
      >
        Sign Out
      </button>
    </div>
  );
};

export default DashboardPage;
