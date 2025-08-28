// src/components/common/MessageDisplay.jsx
import React from 'react';
import { useAuth } from '../../pages/contexts/AuthContext'; // Import useAuth to get messages

const MessageDisplay = () => {
  const { message, messageType } = useAuth(); // Consume message from AuthContext

  if (!message) return null; // Don't render if there's no message

  const typeClasses = {
    error: 'message-error', // Defined in index.css
    success: 'message-success', // Defined in index.css
    info: 'message-info' // Defined in index.css
  };

  return (
    <div className={`message-box ${typeClasses[messageType] || typeClasses.info}`}>
      {message}
    </div>
  );
};

export default MessageDisplay;
