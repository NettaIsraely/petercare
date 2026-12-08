import { Feeding } from '../types/feeding';
import { formatShiftLabel } from './dateHelpers';
import { confirmDialog } from './confirmDialog';

export function confirmFeedingTakeOver(feeding: Feeding): Promise<boolean> {
  const shiftLabel = formatShiftLabel(feeding.shift_type).toLowerCase();
  const assigneeName = feeding.assigned_user?.name ?? 'someone else';

  return confirmDialog({
    title: 'Take Over Shift?',
    message: `This ${shiftLabel} is already assigned to ${assigneeName}. Are you sure you want to take it? They will be notified.`,
    confirmText: 'Take Shift',
  });
}
