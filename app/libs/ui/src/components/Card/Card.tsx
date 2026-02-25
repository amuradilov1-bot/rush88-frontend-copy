'use client';

import { cn } from '../../utils';
import * as React from 'react';

import {
  cardVariants,
  defaultCardActionClassName,
  defaultCardClassName,
  defaultCardContentClassName,
  defaultCardDescriptionClassName,
  defaultCardFooterClassName,
  defaultCardHeaderClassName,
  defaultCardTitleClassName,
} from './Card.styles';

export type CardProps = React.ComponentProps<'div'> & {
  variant?: 'primary' | 'secondary' | 'gradient';
} & { size?: 'default' | 'sm' };

const Card = ({
  className,
  size = 'default',
  variant,
  ...props
}: CardProps) => (
  <div
    data-slot="card"
    data-size={size}
    className={cn(defaultCardClassName, cardVariants({ variant }), className)}
    {...props}
  />
);

const CardHeader = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    data-slot="card-header"
    className={cn(defaultCardHeaderClassName, className)}
    {...props}
  />
);

const CardTitle = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    data-slot="card-title"
    className={cn(defaultCardTitleClassName, className)}
    {...props}
  />
);

const CardDescription = ({
  className,
  ...props
}: React.ComponentProps<'div'>) => (
  <div
    data-slot="card-description"
    className={cn(defaultCardDescriptionClassName, className)}
    {...props}
  />
);

const CardAction = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    data-slot="card-action"
    className={cn(defaultCardActionClassName, className)}
    {...props}
  />
);

const CardContent = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    data-slot="card-content"
    className={cn(defaultCardContentClassName, className)}
    {...props}
  />
);

const CardFooter = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    data-slot="card-footer"
    className={cn(defaultCardFooterClassName, className)}
    {...props}
  />
);

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
