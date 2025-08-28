// src/App.jsx
import React from 'react';
import { useAuth } from './pages/contexts/AuthContext'; // Import the custom hook

// Import components used by App.jsx for conditional rendering
import LoadingSpinner from './components/common/LoadingSpinner';
import AuthFormsPage from './pages/AuthFormsPage';
import DashboardPage from './pages/DashboardPage';

const App = () => {
  const { isAuthenticated, loading } = useAuth(); // Consume auth state

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="container max-w-md w-full p-6 bg-white rounded-lg shadow-xl">
        {/* Conditional rendering based on auth state */}
        {loading ? (
          <LoadingSpinner />
        ) : isAuthenticated ? (
          <DashboardPage />
        ) : (
          <AuthFormsPage />
        )}
      </div>
    </div>
  );
};

export default App;
