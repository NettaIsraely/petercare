import { useCallback, useRef } from 'react';
import { Platform } from 'react-native';

/** Match RN Modal slide exit so the next dialog is not stacked under a dismissing portal. */
const WEB_MODAL_HANDOFF_MS = 300;

/**
 * Schedules work after a modal begins closing. On web, waits for onDismiss or a
 * timeout fallback (iOS Safari/PWA breaks when two Modals overlap). Native can
 * open the next modal immediately.
 */
export function useModalHandoff() {
  const pendingRef = useRef<(() => void) | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flushPending = useCallback(() => {
    if (timerRef.current != null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const action = pendingRef.current;
    pendingRef.current = null;
    action?.();
  }, []);

  const runAfterClose = useCallback(
    (action: () => void) => {
      pendingRef.current = action;
      if (Platform.OS !== 'web') {
        flushPending();
        return;
      }
      if (timerRef.current != null) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(flushPending, WEB_MODAL_HANDOFF_MS);
    },
    [flushPending],
  );

  return { runAfterClose, onModalDismiss: flushPending };
}
