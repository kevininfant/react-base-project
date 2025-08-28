import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Global styles
import App from './App'; // Your main App component
import { AuthProvider } from './pages/contexts/AuthContext'; // The authentication context provider

// Get the root DOM element where the React app will be mounted
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

// Render the entire application
root.render(
  <React.StrictMode>
    {/* AuthProvider wraps the entire app to make auth context available everywhere */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
