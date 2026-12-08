import { Alert, Platform } from 'react-native';

export type ShowAlertOptions = {
  title: string;
  message: string;
  buttonText?: string;
  onDismiss?: () => void;
};

/**
 * Cross-platform alert. Alert.alert does nothing on web; use window.alert instead.
 */
export function showAlert({
  title,
  message,
  buttonText = 'OK',
  onDismiss,
}: ShowAlertOptions): void {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
    onDismiss?.();
    return;
  }

  Alert.alert(title, message, [{ text: buttonText, onPress: onDismiss }], {
    cancelable: true,
    onDismiss,
  });
}
