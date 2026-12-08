import { TimelineEvent } from '../types/events';
import { confirmDialog } from './confirmDialog';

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
  return confirmDialog({
    title: 'Delete Event?',
    message: `Are you sure you want to delete this ${label}? This cannot be undone.`,
    confirmText: 'Delete',
    destructive: true,
  });
}
