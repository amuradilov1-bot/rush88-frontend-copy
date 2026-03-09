import { Button, cn } from '@rush88/ui';
import { SocialLogin } from './types';

type SocialLoginGridProps = {
  items: SocialLogin[];
  buttonClassName: string;
  onItemClick?: (item: SocialLogin) => void;
};

export const SocialLoginGrid = ({
  items,
  buttonClassName,
  onItemClick,
}: SocialLoginGridProps) => (
  <section className="grid grid-cols-5 justify-items-center gap-5">
    {items.map(item => (
      <Button
        key={item.label}
        type="button"
        className={cn(buttonClassName)}
        aria-label={item.ariaLabel}
        onClick={() => onItemClick?.(item)}
        data-testid={`account-social-${item.label.toLowerCase().replace(/\s+/g, '-')}-button`}
      >
        {item.badge}
      </Button>
    ))}
  </section>
);
