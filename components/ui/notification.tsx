'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { uiActions } from '@/lib/slices/uiSlice';
import './Notification.scss';

export default function Notification() {
  const dispatch = useAppDispatch();
  const notification = useAppSelector((state) => state.ui.notification);

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => {
      dispatch(uiActions.hideNotification());
    }, 4000);
    return () => clearTimeout(timer);
  }, [notification, dispatch]);

  if (!notification) return null;

  return (
    <div className={`notification notification--${notification.status}`}>
      <div className="notification__content">
        <strong className="notification__title">{notification.title}</strong>
        <p
          className="notification__message"
          dangerouslySetInnerHTML={{ __html: notification.message }}
        />
      </div>
      <button
        className="notification__close"
        onClick={() => dispatch(uiActions.hideNotification())}
        aria-label="Close notification"
      >
        ✕
      </button>
    </div>
  );
}
