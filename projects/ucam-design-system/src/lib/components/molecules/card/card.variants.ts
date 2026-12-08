import { cva, type VariantProps } from 'class-variance-authority';

export const cardVariants = cva(
  'rounded-lg border border-border bg-card text-card-foreground transition-colors',
  {
    variants: {
      elevation: {
        default: 'shadow-sm',
        flat: 'shadow-none',
        raised: 'shadow-md',
      },
      padding: {
        default: 'p-6',
        compact: 'p-4',
        none: 'p-0',
      },
      acionavel: {
        true: 'cursor-pointer hover:border-ring/60 hover:bg-accent/30',
        false: '',
      },
    },
    defaultVariants: {
      elevation: 'default',
      padding: 'default',
      acionavel: false,
    },
  },
);

export type CardVariants = VariantProps<typeof cardVariants>;
