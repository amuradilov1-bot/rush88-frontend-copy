import { FieldValues, FormProvider, UseFormReturn } from 'react-hook-form';
import { ComponentPropsWithRef, FormEventHandler } from 'react';

type FormProps<V extends FieldValues> = Omit<
  ComponentPropsWithRef<'form'>,
  'onSubmit'
> & {
  onSubmit: (values: V) => void;
  form: UseFormReturn<V>;
};
export const Form = <V extends FieldValues>({
  children,
  onSubmit,
  form: formInstance,
  ...props
}: FormProps<V>) => {
  const handleSubmit: FormEventHandler<HTMLFormElement> = e => {
    e.stopPropagation();
    formInstance.handleSubmit(onSubmit)(e);
  };

  return (
    <FormProvider {...formInstance}>
      <form onSubmit={handleSubmit} {...props}>
        {children}
      </form>
    </FormProvider>
  );
};
