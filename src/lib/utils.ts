import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { isPast, isToday, differenceInDays } from 'date-fns';

type DateStatus = 'atrasada' | 'hoje' | 'em-breve' | 'normal';

/**
 * @param dueDateString 
 * @returns
 */
export function getDateStatus(dueDateString: string | null | undefined): DateStatus {
  if (!dueDateString) {
    return 'normal';
  }

  const dueDate = new Date(dueDateString);
  const today = new Date();
  

  const dueDateStartOfDay = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate());
  const todayStartOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (isPast(dueDateStartOfDay) && !isToday(dueDateStartOfDay)) {
    return 'atrasada';
  }

  if (isToday(dueDate)) {
    return 'hoje';
  }

  const daysUntilDue = differenceInDays(dueDate, today);
  if (daysUntilDue >= 0 && daysUntilDue <= 3) { 
    return 'em-breve';
  }

  return 'normal';
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
