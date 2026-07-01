import { Alert, Platform } from 'react-native';
import { TimelineEvent } from '../types/events';

function getEventLabel(event: TimelineEvent): string {
  switch (event.kind) {
    case 'ride':
      return 'ride';
    case 'task':
      return 'task';
    case 'treatment':
      return 'treatment';
    default:
      return 'event';
  }
}

export function confirmEventDelete(event: TimelineEvent): Promise<boolean> {
  const label = getEventLabel(event);
  const message = `Are you sure you want to delete this ${label}? This cannot be undone.`;

  if (Platform.OS === 'web') {
    return Promise.resolve(
      window.confirm(`Delete Event?\n\n${message}`),
    );
  }

  return new Promise((resolve) => {
    Alert.alert(
      'Delete Event?',
      message,
      [
        { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
        { text: 'Delete', style: 'destructive', onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) },
    );
  });
}
