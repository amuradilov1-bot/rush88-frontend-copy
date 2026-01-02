import { Field, FieldProps } from './Field';
import {
  Select as BaseSelect,
  type SelectProps as BaseSelectProps,
} from '../../Select';
import { Controller, useFormContext } from 'react-hook-form';

type SelectProps = Omit<FieldProps, 'children'> & {
  selectProps: Omit<BaseSelectProps, 'onValueChange' | 'value' | 'name'>;
};

export const Select = ({ name, selectProps, ...props }: SelectProps) => {
  const { control } = useFormContext();

  return (
    <Field name={name} {...props}>
      {fieldProps => (
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <BaseSelect
              {...selectProps}
              onValueChange={field.onChange}
              value={field.value}
              disabled={field.disabled || selectProps.disabled}
              name={name}
              triggerProps={{
                ref: field.ref,
                onBlur: field.onBlur,
                ...fieldProps,
              }}
            />
          )}
        />
      )}
    </Field>
  );
};
