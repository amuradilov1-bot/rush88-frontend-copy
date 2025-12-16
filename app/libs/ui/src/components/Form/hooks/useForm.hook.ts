import { zodResolver } from '@hookform/resolvers/zod';
import {
  FieldValues,
  useForm as useReactHookForm,
  UseFormProps as UseReactHookFormProps,
} from 'react-hook-form';
import { z } from 'zod';

type UseFormProps<T extends FieldValues> = UseReactHookFormProps<T>;

export const useForm = <T extends FieldValues, S extends z.Schema = z.Schema>(
  props: UseFormProps<T> & { zodSchema: S },
) => {
  const {
    mode = 'onBlur',
    shouldUnregister = true,
    criteriaMode = 'all',
    zodSchema,
    ...rest
  } = props ?? {};

  const form = useReactHookForm<T>({
    mode,
    shouldUnregister,
    criteriaMode,
    resolver: zodResolver(zodSchema),
    ...rest,
  });

  return form;
};
