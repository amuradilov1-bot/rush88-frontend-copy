import { Field, FieldProps } from './Field';
import { Input as BaseInput, InputProps as BaseInputProps } from '../../Input';
import { useFormContext } from 'react-hook-form';

type InputControlProps = Omit<FieldProps, 'children' | 'type'> & {
  inputProps?: BaseInputProps;
  type?: typeof BaseInput.Text | typeof BaseInput.Password;
};

export const Input = ({
  name,
  inputProps,
  type,
  ...props
}: InputControlProps) => {
  const { register } = useFormContext();

  const InputComponent = type ?? BaseInput.Text;

  return (
    <Field name={name} {...props}>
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
