import { Field, FieldProps } from './Field';
import { Input as BaseInput, InputProps as BaseInputProps } from '../../Input';
import { useFormContext } from 'react-hook-form';
import { ReactNode } from 'react';

type InputControlProps = Omit<FieldProps, 'children' | 'type'> & {
  inputProps?: BaseInputProps;
  type?: typeof BaseInput.Text | typeof BaseInput.Password;
  labelSuffix?: ReactNode;
};

export const Input = ({
  name,
  inputProps,
  type,
  labelSuffix,
  ...props
}: InputControlProps) => {
  const { register } = useFormContext();

  const InputComponent = type ?? BaseInput.Text;

  return (
    <Field name={name} {...props} labelSuffix={labelSuffix}>
      {fieldProps => (
        <InputComponent
          {...register(name, { valueAsNumber: inputProps?.type === 'number' })}
          {...fieldProps}
          {...inputProps}
        />
      )}
    </Field>
  );
};
