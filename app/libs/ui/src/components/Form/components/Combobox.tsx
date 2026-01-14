import { Field, FieldProps } from './Field';
import {
  ComboboxProps as BaseComboboxProps,
  Combobox as BaseCombobox,
} from '../../Combobox';
import { Controller, useFormContext } from 'react-hook-form';

type ComboboxProps = Omit<FieldProps, 'children'> & {
  comboboxProps?: Omit<BaseComboboxProps, 'onChange' | 'value' | 'name'>;
};

export const Combobox = ({ name, comboboxProps, ...props }: ComboboxProps) => {
  const { control } = useFormContext();
  return (
    <Field name={name} {...props}>
      {fieldProps => (
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <BaseCombobox
              {...comboboxProps}
              disabled={field.disabled}
              value={field.value}
              onChange={field.onChange}
              triggerProps={{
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
