// src/pages/AuthFormsPage.jsx
import React from 'react';
import MessageDisplay from '../components/common/MessageDisplay'; // Reusable message display
import SignUpForm from '../components/forms/SignUpForm';
import SignInForm from '../components/forms/SignInForm';

const AuthFormsPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Welcome!</h1>
      <MessageDisplay /> {/* Display any auth-related messages */}
      <SignUpForm />
      <SignInForm />
    </div>
  );
};

export default AuthFormsPage;
