import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearNotification } from '../redux/notification/notificationSlice';

// Notification component to display messages to the user
const Notification = () => {
  const dispatch = useDispatch(); 
  const { message, type } = useSelector(state => state.notification); // Access notification state from Redux

  // Auto-clear notification after 3 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => dispatch(clearNotification()), 3000);
      return () => clearTimeout(timer);
    }
  }, [message, dispatch]); // Clear the timer if message changes or component unmounts

  if (!message) return null;
 // If there's no message, don't render anything
  return (
    <div
      className={`alert alert-${type} alert-dismissible fade show position-fixed top-0 end-0 m-3`}
      role="alert"
      style={{ zIndex: 3000, minWidth: 250 }} // Ensure it appears above other content
    >
      {message} 
      <button
        type="button"
        className="btn-close"
        aria-label="Close"
        onClick={() => dispatch(clearNotification())}
      ></button>
    </div>
  );
};

export default Notification;
// The Notification component is a functional component that displays notifications to the user.
// It uses Redux to manage the notification state and automatically clears the notification after 3 seconds.