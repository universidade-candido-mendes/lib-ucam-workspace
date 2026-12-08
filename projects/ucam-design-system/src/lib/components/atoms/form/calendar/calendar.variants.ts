import { cva, type VariantProps } from 'class-variance-authority';

export const calendarTriggerVariants = cva(
  'flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer',
);

export type CalendarTriggerVariants = VariantProps<typeof calendarTriggerVariants>;
