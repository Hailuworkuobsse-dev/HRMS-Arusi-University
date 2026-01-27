import { useForm as useHookForm, UseFormProps } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { AnyObjectSchema } from 'yup';

interface UseFormArgs<T extends object> extends UseFormProps<T> {
  schema: AnyObjectSchema;
}

export function useForm<T extends object>({ schema, ...rest }: UseFormArgs<T>) {
  const form = useHookForm<T>({
    ...rest,
    resolver: yupResolver(schema),
  });

  return form;
}
