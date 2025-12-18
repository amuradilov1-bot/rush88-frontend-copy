import { cn } from '../../utils';
import { HTMLAttributes, ReactNode } from 'react';
import {
  headerStyles,
  leftSectionStyles,
  rightSectionStyles,
  logoContainerStyles,
} from './Header.styles';

export type HeaderProps = HTMLAttributes<HTMLElement> & {
  logo?: ReactNode;
  leftContent?: ReactNode;
  rightContent?: ReactNode;
  className?: string;
};

export const Header = ({
  logo,
  leftContent,
  rightContent,
  className,
  ...props
}: HeaderProps) => {
  return (
    <header className={cn(headerStyles, className)} {...props}>
      <div className={leftSectionStyles}>
        {leftContent}
        {logo && <div className={logoContainerStyles}>{logo}</div>}
      </div>

      <div className={rightSectionStyles}>{rightContent}</div>
    </header>
  );
};
