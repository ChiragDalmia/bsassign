import React, { useEffect, useState } from 'react';

function Notification({ notification, onDismiss }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (notification) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [notification]);

  if (!notification) return null;

  return (
    <div className={`notification notification--${notification.type} ${visible ? 'notification--show' : ''}`}>
      <span>{notification.message}</span>
      <button className="notification__close" onClick={onDismiss} aria-label="Dismiss">
        &times;
      </button>
    </div>
  );
}

export default Notification;
