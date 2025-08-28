// src/components/forms/SignUpForm.jsx
import React, { useState } from 'react';
import { useAuth } from '../../pages/contexts/AuthContext'; // Import useAuth to access signup function

const SignUpForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
   // CORRECT: Call useAuth() at the top level and destructure all needed values
  const { signup, loading, displayMessage } = useAuth(); // Get signup function and loading state from context

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      // Using context's displayMessage for consistent UX
   displayMessage('Please enter both email and password.', 'error');
      return;
    }
    await signup(email, password);
    setEmail('');
    setPassword('');
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Sign Up</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-group">
          <label htmlFor="signup-email">Email</label>
          <input
            type="email"
            id="signup-email"
            placeholder="email@example.com"
            required
            className="w-full p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="signup-password">Password</label>
          <input
            type="password"
            id="signup-password"
            placeholder="Min 6 characters"
            required
            className="w-full p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn bg-blue-600 hover:bg-blue-700" disabled={loading}>
          {loading ? 'Signing Up...' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
};

export default SignUpForm;
