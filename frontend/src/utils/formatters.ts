import dayjs from 'dayjs';

export const formatDate = (date: string | Date): string =>
  dayjs(date).format('MMM DD, YYYY');

export const formatDateTime = (date: string | Date): string =>
  dayjs(date).format('MMM DD, YYYY HH:mm');

export const isOverdue = (dueDate: string | Date): boolean =>
  dayjs(dueDate).isBefore(dayjs(), 'day');
