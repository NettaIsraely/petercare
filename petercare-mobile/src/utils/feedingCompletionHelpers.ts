import { Feeding } from '../types/feeding';
import { formatShiftLabel, formatUserFacingDate, isToday } from './dateHelpers';
import { confirmDialog } from './confirmDialog';

function formatScheduledDateLabel(scheduleDate: string): string {
  return formatUserFacingDate(scheduleDate);
}

export function confirmFeedingCompletionIfNeeded(feeding: Feeding): Promise<boolean> {
  if (isToday(feeding.schedule_date)) {
    return Promise.resolve(true);
  }

  const shiftLabel = formatShiftLabel(feeding.shift_type).toLowerCase();
  const scheduledDate = formatScheduledDateLabel(feeding.schedule_date);

  return confirmDialog({
    title: 'Confirm Feeding Completion',
    message: `This ${shiftLabel} is scheduled for ${scheduledDate}, not today. Are you sure you want to mark it complete?`,
    confirmText: 'Mark Complete',
  });
}
