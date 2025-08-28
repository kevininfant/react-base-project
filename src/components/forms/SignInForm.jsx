// src/components/forms/SignInForm.jsx
import React, { useState } from 'react';
import { useAuth } from '../../pages/contexts/AuthContext'; // Import useAuth to access login function

const SignInForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
 // CORRECT: Call useAuth() at the top level and destructure all needed values
  const { login, loading, displayMessage } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      // Using context's displayMessage for consistent UX
      displayMessage('Please enter both email and password.', 'error');
      return;
    }
    await login(email, password);
    setEmail('');
    setPassword('');
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Sign In</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-group">
          <label htmlFor="signin-email">Email</label>
          <input
            type="email"
            id="signin-email"
            placeholder="email@example.com"
            required
            className="w-full p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="signin-password">Password</label>
          <input
            type="password"
            id="signin-password"
            placeholder="Your password"
            required
            className="w-full p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn bg-indigo-600 hover:bg-indigo-700" disabled={loading}>
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
};

export default SignInForm;
