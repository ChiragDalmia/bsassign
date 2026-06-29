import { useState, useCallback, useRef, useEffect } from 'react';

export function useNotification() {
  const [notification, setNotification] = useState(null);
  const timerRef = useRef(null);

  const notify = useCallback((message, type = 'success') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setNotification({ message, type, id: Date.now() });
    timerRef.current = setTimeout(() => setNotification(null), 3500);
  }, []);

  const dismiss = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setNotification(null);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { notification, notify, dismiss };
}
