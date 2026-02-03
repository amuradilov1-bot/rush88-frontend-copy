import { ComponentProps, ReactNode, useId } from 'react';
import { cn } from '../../../../utils';
import { Description } from './Description';
import { useFormState } from 'react-hook-form';
import { LabelProps, Label } from '../../../Label';
import { ErrorMessage, ErrorMessageProps } from './ErrorMessage';

export type FieldProps = Omit<ComponentProps<'div'>, 'children'> & {
  id?: string;
  name: string;
  label?: string;
  labelProps?: LabelProps;
  labelBarProps?: ComponentProps<'div'>;
  description?: string;
  errorVariant?: ErrorMessageProps['variant'];
  children: (fieldProps: {
    id: string;
    'aria-describedby': string;
    'aria-invalid': boolean;
  }) => ReactNode;
};

export const Field = ({
  id: propsId,
  name,
  className,
  label,
  labelProps,
  labelBarProps,
  description,
  errorVariant,
  children,
  ...props
}: FieldProps) => {
  const genId = useId();
  const id = propsId ?? genId;
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;

  const { errors } = useFormState({ name });
  const error = errors?.[name];
  const errorMessage = error && String(error.message);

  const fieldProps = {
    id,
    'aria-describedby': [error ? errorId : '', description ? descriptionId : '']
      .join(' ')
      .trim(),
    'aria-invalid': !!error,
  };

  return (
    <div className={cn('mb-4', className)} {...props}>
      {label && (
        <div
          {...labelBarProps}
          className={cn(
            'mb-1.5 flex justify-between',
            labelBarProps?.className,
          )}
        >
          <Label
            htmlFor={id}
            className={cn(error && 'text-danger-500')}
            {...labelProps}
          >
            {label}
          </Label>
        </div>
      )}

      {children(fieldProps)}

      <ErrorMessage
        className="mt-0"
        id={errorId}
        message={errorMessage}
        variant={errorVariant}
      />

      {description && (
        <div className="mt-1 flex justify-between">
          <Description id={descriptionId}>{description}</Description>
        </div>
      )}
    </div>
  );
};
