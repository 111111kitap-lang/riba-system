import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const FORM_TYPES = {
  student: 'student',
  teacher: 'teacher',
  parent: 'parent',
} as const;

export const FORM_ITEM_COUNTS = {
  student: 20,
  teacher: 19,
  parent: 19,
} as const;

export const CLASSES_LIST = [
  '9-A', '9-B', '9-C', '9-D', '9-E', '9-F', '9-G', '9-H',
  '10-A', '10-B', '10-C', '10-D', '10-E', '10-F', '10-G', '10-H', '10-K',
  '11-A', '11-B', '11-C', '11-D', '11-E',
  '12-A', '12-B', '12-C', '12-D', '12-E', '12-F', '12-G',
];
