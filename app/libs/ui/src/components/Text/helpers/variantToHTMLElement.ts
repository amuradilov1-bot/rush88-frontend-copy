import { TextVariantProps } from '../Text.styles';

export const variantToHTMLElementMap = {
  heading6xl: 'h1',
  heading5xl: 'h2',
  heading4xl: 'h3',
  heading3xl: 'h4',
  heading2xl: 'h5',
  headingXl: 'h6',
} as const;

export type VariantToHTMLElementMap =
  (typeof variantToHTMLElementMap)[keyof typeof variantToHTMLElementMap];

type TextVariant = TextVariantProps['variant'];

export const variantToHTMLElement = (variant: TextVariant) => {
  switch (variant) {
    case 'headingXl':
      return 'h6';
    case 'heading2xl':
      return 'h5';
    case 'heading3xl':
      return 'h4';
    case 'heading4xl':
      return 'h3';
    case 'heading5xl':
      return 'h2';
    case 'heading6xl':
      return 'h1';
    default:
      return 'p';
  }
};
