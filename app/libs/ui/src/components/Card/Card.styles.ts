import { cn } from '../../utils';
import { cva } from 'class-variance-authority';

export const defaultCardClassName = cn(
  'ring-foreground/10 bg-card text-card-foreground gap-4 overflow-hidden rounded-xl py-4 text-sm ring-1 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl group/card flex flex-col',
);

export const defaultCardHeaderClassName = cn(
  'group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3',
);

export const defaultCardTitleClassName = cn(
  'text-base leading-snug font-medium group-data-[size=sm]/card:text-sm',
);

export const defaultCardDescriptionClassName = cn(
  'text-muted-foreground text-sm',
);

export const defaultCardActionClassName = cn(
  'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
);

export const defaultCardContentClassName = cn(
  'px-4 group-data-[size=sm]/card:px-3',
);

export const defaultCardFooterClassName = cn(
  'bg-muted/50 flex items-center rounded-b-xl border-t p-4 group-data-[size=sm]/card:p-3',
);

export const cardVariants = cva('w-full rounded-lg', {
  variants: {
    variant: {
      primary: 'bg-card-primary text-white my-4 p-6',
      secondary: 'bg-card-secondary text-white p-6',
      gradient:
        'bg-card-gradient [background-image:var(--background-image-card-gradient-primary)] text-white p-6',
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
});
