import type { InputProps } from '../../Input';
import { Input as RootInput } from '../../Input';
import { cn } from '../../../utils';

export type InputGroupInputProps = InputProps<'input'>;

export const Input = ({
  className,
  containerClassName,
  inputContainerClassName,
  inputClassName,
  dataSlot,
  variant,
  ...props
}: InputGroupInputProps) => {
  return (
    <RootInput.Text
      dataSlot={dataSlot ?? 'input-group-control'}
      containerClassName={cn('flex-1', containerClassName)}
      inputContainerClassName={cn(inputContainerClassName)}
      inputClassName={cn(inputClassName, className)}
      variant={variant}
      {...props}
    />
  );
};
