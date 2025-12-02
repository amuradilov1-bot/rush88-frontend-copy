'use client';
import { extendVariants } from '@heroui/system';
import { Button as LibButton } from '@heroui/button';
import css from './button.module.scss';
import { CSSProperties } from 'react';

const commonButtonStyles = `

`;

const BaseButton = extendVariants(LibButton, {
  variants: {
    color: {
      primaryGreen: `
        ${commonButtonStyles} rounded-[6px]
        ${css.buttonWithBg01}
        text-[#FFFFFF]
      `,
      primaryOrange: `
        ${commonButtonStyles} rounded-[6px]
        ${css.buttonWithBg02}
        text-[#FFFFFF]
      `,
      searchIcon: `
        ${commonButtonStyles}  bg-[#1A2A46] rounded-[4px]
        flex items-center justify-center
        ${css.buttonWithBg03}
        w-[42px] h-[42px]
        min-w-[42px] max-w-[42px] p-0
        
      `,
      giftIcon: `
        ${commonButtonStyles}  bg-[#1A2A46] rounded-[4px]
        flex items-center justify-center
        ${css.buttonWithBg05}
        w-[42px] h-[42px]
        bg-[#097521]
        min-w-[42px] max-w-[42px] p-0
      `,
      bellIcon: `
        ${commonButtonStyles}  bg-[#1A2A46] rounded-[4px]
        flex items-center justify-center
        ${css.buttonWithBg04}
        w-[42px] h-[42px]
        min-w-[42px] max-w-[42px] p-0
      `,
      
    },
    isLoading: { true: `opacity-100 ${css.loadingButton}` },
    isIconOnly: { true: `p-0` },
    size: { sm: 'py-0 px-[14px]', md: 'p-[10px_12px] sm:p-[10px_20px]' },
    'min-width': { md: 'min-w-[140px]', unset: 'min-w-unset', fit: 'min-w-fit' },
  },
  defaultVariants: { color: 'default', disableRipple: 'true', spinner: '' },
});

type BaseButtonProps = React.ComponentPropsWithoutRef<typeof BaseButton>;

export interface ButtonProps extends Omit<BaseButtonProps, 'style'> {
  snake?: boolean; // enable snake
  snakeGapPx?: number; // distance from button edge
  snakeColor?: string;
  snakeStrokePx?: number;
  snakeDurationMs?: number;
  snakeSegmentFrac?: number; // visible segment length, e.g. 0.16
  snakeRadiusPx?: number; // corner radius
  style?: CSSProperties;
}

export default function Button({
  style,
  color,
  isDisabled,
  ...props
}: ButtonProps) {

  const wrapperVars = style;

  return (
    <div className={css.sectionWrapper} style={wrapperVars}>
      <BaseButton color={color} isDisabled={isDisabled} {...props} />
    </div>
  );
}

export { Button };

