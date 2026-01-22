import { Text } from '../../Text';
import { cn } from '../../../utils';

type DividerProps = {
  label: string;
  containerClassName?: string;
};

export const Divider = ({ label, containerClassName }: DividerProps) => (
  <div className={cn('flex items-center text-center', containerClassName)}>
    <span
      className={cn(
        'bg-gradient-form-divider-200 mt-2 mb-4 block h-0.5 w-full rounded-full',
      )}
    />
    <Text
      variant="bodyLg"
      weight="semibold"
      className={cn('mx-2', 'text-secondary -mt-2 text-xs')}
    >
      {label}
    </Text>
    <span
      className={cn(
        'bg-gradient-form-divider-300 mt-2 mb-4 block h-0.5 w-full rounded-full',
      )}
    />
  </div>
);
