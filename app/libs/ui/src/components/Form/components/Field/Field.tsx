import { ComponentProps, ReactNode, useId } from 'react';
import { cn } from '../../../../utils';
import { Description } from './Description';
import { useFormState } from 'react-hook-form';
import { LabelProps, Label } from '../../../Label';
import { ErrorMessage, ErrorMessageProps } from './ErrorMessage';
import { LabelSuffix } from './LabelSuffix';

export type FieldProps = Omit<ComponentProps<'div'>, 'children'> & {
  id?: string;
  name: string;
  label?: string;
  labelProps?: LabelProps;
  labelBarProps?: ComponentProps<'div'>;
  description?: string;
  errorVariant?: ErrorMessageProps['variant'];
  /** Renders in the top-right of the label row (e.g. optional badge). */
  labelSuffix?: ReactNode;
  errorPosition?: 'absolute' | 'relative';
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
  labelSuffix,
  errorPosition = 'relative',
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
    <div className={cn('relative mb-4', className)} {...props}>
      {label && (
        <div
          {...labelBarProps}
          className={cn(
            'mb-1.5 flex items-center justify-between',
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

          {labelSuffix && <LabelSuffix>{labelSuffix}</LabelSuffix>}
        </div>
      )}

      {children(fieldProps)}

      <ErrorMessage
        className={cn('mt-0', errorPosition)}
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
