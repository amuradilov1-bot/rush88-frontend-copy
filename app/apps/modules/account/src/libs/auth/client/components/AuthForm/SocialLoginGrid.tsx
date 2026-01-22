import { Button, cn } from '@rush88/ui';
import { SocialLogin } from './types';

type SocialLoginGridProps = {
  items: SocialLogin[];
  buttonClassName: string;
  ariaLabelTemplate: (label: string) => string;
  onItemClick?: (item: SocialLogin) => void;
};

export const SocialLoginGrid = ({
  items,
  buttonClassName,
  ariaLabelTemplate,
  onItemClick,
}: SocialLoginGridProps) => (
  <section className="grid grid-cols-5 justify-items-center gap-5">
    {items.map(item => (
      <Button
        key={item.label}
        type="button"
        className={cn(buttonClassName)}
        aria-label={ariaLabelTemplate(item.label)}
        onClick={() => onItemClick?.(item)}
      >
        {item.badge}
      </Button>
    ))}
  </section>
);
