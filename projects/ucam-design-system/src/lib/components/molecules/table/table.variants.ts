import { cva, type VariantProps } from 'class-variance-authority';

export const tableVariants = cva('w-full caption-bottom text-sm', {
  variants: {
    compact: {
      true: '[&_th]:px-2 [&_th]:py-1.5 [&_td]:px-2 [&_td]:py-1.5',
      false: '[&_th]:px-4 [&_th]:py-3 [&_td]:px-4 [&_td]:py-3',
    },
    striped: {
      true: '[&_tbody_tr:nth-child(even)]:bg-muted/50',
      false: '',
    },
  },
  defaultVariants: {
    compact: false,
    striped: false,
  },
});

export type TableVariants = VariantProps<typeof tableVariants>;
