import { cva, type VariantProps } from 'class-variance-authority';

export const alertVariants = cva(
  'relative flex w-full items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm',
  {
    variants: {
      tone: {
        info: 'border-border bg-background text-foreground',
        success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
        warning: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
        danger: 'border-destructive/50 bg-destructive/10 text-destructive',
      },
    },
    defaultVariants: {
      tone: 'info',
    },
  },
);

export type AlertVariants = VariantProps<typeof alertVariants>;
