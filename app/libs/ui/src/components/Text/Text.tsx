import { ComponentProps, ElementType } from 'react';
import { TextVariantProps, textVariants } from './Text.styles';
import { variantToHTMLElement, VariantToHTMLElementMap } from './helpers';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../utils';

type TextVariant = TextVariantProps['variant'];

type TextInternalProps<TElement extends ElementType> = TextVariantProps & {
  variant: TextVariant;
  as?: TElement;
  asChild?: boolean;
};

type VariantToHTMLElement<TVariant extends TextVariant> =
  TVariant extends keyof VariantToHTMLElementMap
    ? VariantToHTMLElementMap[TVariant]
    : 'p';

export type TextProps<
  TVariant extends TextVariant = 'bodyMd',
  TElement extends ElementType = VariantToHTMLElement<TVariant>,
> = TextInternalProps<TElement> &
  Omit<ComponentProps<TElement>, keyof TextInternalProps<TElement>>;

export const Text = <
  TVariant extends TextVariant = 'bodyMd',
  TElement extends ElementType = VariantToHTMLElement<TVariant>,
>({
  as,
  asChild,
  variant,
  weight,
  className,
  ...props
}: TextProps<TVariant, TElement>) => {
  const Component: ElementType = (() => {
    if (asChild) return Slot;
    if (as) return as;

    return variantToHTMLElement(variant);
  })();
  return (
    // TODO: refactor the component to avoid recreting on every render
    // eslint-disable-next-line react-hooks/static-components
    <Component
      className={cn(textVariants({ variant, weight, className }))}
      {...props}
    />
  );
};
