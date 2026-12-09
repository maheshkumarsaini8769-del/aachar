import { useEffect, useRef } from 'react';

/**
 * Intercepts the mobile/browser Back button (popstate) when a modal or drawer is open,
 * closing the overlay instead of exiting or navigating away.
 */
export const useBackHandler = (isOpen, onClose, key = 'modal') => {
  const pushedRef = useRef(false);
  const closedByPopRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (isOpen) {
      closedByPopRef.current = false;
      if (!pushedRef.current) {
        window.history.pushState({ __overlay: key }, '');
        pushedRef.current = true;
      }

      const handlePopState = () => {
        if (pushedRef.current) {
          pushedRef.current = false;
          closedByPopRef.current = true;
          onCloseRef.current?.();
        }
      };

      window.addEventListener('popstate', handlePopState);
      return () => {
        window.removeEventListener('popstate', handlePopState);
      };
    } else if (pushedRef.current && !closedByPopRef.current) {
      pushedRef.current = false;
      if (window.history.state?.__overlay === key) {
        window.history.back();
      }
    }
  }, [isOpen, key]);
};
