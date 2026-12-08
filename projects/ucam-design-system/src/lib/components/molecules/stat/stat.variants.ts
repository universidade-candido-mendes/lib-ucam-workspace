import { cva, type VariantProps } from 'class-variance-authority';

export const statVariants = cva(
  'flex flex-col gap-1 rounded-lg border border-border bg-card p-4 text-card-foreground',
  {
    variants: {
      tone: {
        default: '',
        success: 'border-emerald-500/30 bg-emerald-500/5',
        warning: 'border-amber-500/30 bg-amber-500/5',
        danger: 'border-destructive/40 bg-destructive/5',
      },
    },
    defaultVariants: {
      tone: 'default',
    },
  },
);

export type StatVariants = VariantProps<typeof statVariants>;
