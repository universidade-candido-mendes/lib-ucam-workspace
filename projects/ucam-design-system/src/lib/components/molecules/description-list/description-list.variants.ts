import { cva, type VariantProps } from 'class-variance-authority';

export const descriptionListVariants = cva('grid gap-4', {
  variants: {
    columns: {
      1: 'grid-cols-1',
      2: 'grid-cols-1 sm:grid-cols-2',
      3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    },
  },
  defaultVariants: {
    columns: 2,
  },
});

export type DescriptionListVariants = VariantProps<typeof descriptionListVariants>;
