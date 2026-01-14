import { Field, FieldProps } from './Field';
import { Checkbox as BaseCheckbox } from '../../Checkbox';
import { Controller, useFormContext } from 'react-hook-form';
import { ComponentProps } from 'react';

type CheckboxProps = Omit<FieldProps, 'children' | 'label'> & {
  checkboxProps?: Omit<
    ComponentProps<typeof BaseCheckbox>,
    'onCheckedChange' | 'checked' | 'name'
  >;
  label?: string;
};

export const Checkbox = ({
  name,
  label,
  checkboxProps,
  ...props
}: CheckboxProps) => {
  const { control } = useFormContext();
  return (
    <Field name={name} {...props}>
      {fieldProps => (
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <BaseCheckbox
              {...checkboxProps}
              {...fieldProps}
              label={label}
              disabled={field.disabled}
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />
      )}
    </Field>
  );
};
