import { ComponentProps } from 'react';

import { cn } from '../../utils';
import { Body, Header, Footer, Cell, Row, Head, Caption } from './components';

export type RootProps = ComponentProps<'table'> & {
  striped?: boolean;
};

export const Root = ({ className, striped = true, ...props }: RootProps) => {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn(
          'w-full caption-bottom text-sm text-white [&_tbody]:bg-tertiary-500 [&_tfoot]:bg-tertiary-500',
          striped &&
            '[&_tbody_tr:nth-child(even):not(:hover):not([data-state=selected])]:bg-tertiary-400',
          className,
        )}
        {...props}
      />
    </div>
  );
};

export const Table = {
  Root,
  Body,
  Caption,
  Cell,
  Footer,
  Head,
  Header,
  Row,
};
