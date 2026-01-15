/* eslint-disable @typescript-eslint/no-explicit-any */
import { Stack } from '@mui/material';
import React, { useMemo } from 'react';
import BaseText from '../Texts';
import { useFormikContext } from 'formik';
import CustomErrorMessage from './CustomErrorMessage';

export default function TextAreaForm({
  label,
  name,
  fullWidth,
  placeholder,
  onChange,
  inputProps
}: {
  label?: string;
  fullWidth?: boolean;
  placeholder?: string;
  inputProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  const data = useFormikContext<Record<string, any>>();
  const { setFieldValue, values, errors } = data ?? {};
  const fieldValue = useMemo(() => {
    if (name) {
      return values?.[name] ?? '';
    }
    return '';
  }, [name, values]);
  return (
    <Stack
      spacing={1}
      sx={{
        width: fullWidth ? '100%' : 'auto'
      }}
    >
      {label && <BaseText>{label}</BaseText>}
      <textarea
        className='textarea-form'
        placeholder={placeholder}
        {...inputProps}
        name={name}
        style={{
          ...inputProps?.style,
          width: fullWidth ? '100%' : 'auto'
        }}
        rows={5}
        value={fieldValue}
        onChange={(event) => {
          const val = event.target.value;
          if (name) {
            setFieldValue(name, val);
          } else if (onChange) {
            onChange(event);
          }
        }}
      ></textarea>
      {errors?.[name || ''] && <CustomErrorMessage message={errors[name ?? '']} />}
    </Stack>
  );
}
