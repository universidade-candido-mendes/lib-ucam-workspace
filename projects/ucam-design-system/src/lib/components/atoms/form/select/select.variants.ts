import { cva, type VariantProps } from 'class-variance-authority';

export const selectTriggerVariants = cva(
  'flex h-9 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
);

export type SelectTriggerVariants = VariantProps<typeof selectTriggerVariants>;
