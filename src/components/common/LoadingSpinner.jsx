  // src/components/common/LoadingSpinner.jsx
  import React from 'react';

  const LoadingSpinner = () => (
    <div className="text-center p-8">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
      <p className="mt-4 text-gray-700">Loading user data...</p>
    </div>
  );

  export default LoadingSpinner;
