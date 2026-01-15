/* eslint-disable @typescript-eslint/no-explicit-any */
import { Stack } from '@mui/material';
import React from 'react';
import BaseText from '../Texts';

export default function BaseTextAreaForm({
  label,
  name,
  fullWidth,
  placeholder,
  onChange,
  value,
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
        value={value}
        onChange={onChange}
      ></textarea>
    </Stack>
  );
}
