/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Stack } from '@mui/material';
import React, { useMemo } from 'react';
import BaseText from '../Texts';
import { getIn, useFormikContext } from 'formik';
import CustomErrorMessage from './CustomErrorMessage';

export default function InputForm({
  label,
  fullWidth,
  Icon,
  SuffixIcon,
  placeholder,
  inputProps,
  handleSuffixClick,
  handleChange,
  name
}: {
  label?: string;
  fullWidth?: boolean;
  Icon?: React.ElementType | null;
  SuffixIcon?: React.ElementType | null;
  placeholder?: string;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  handleSuffixClick?: () => void;
  handleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
}) {
  const data = useFormikContext<Record<string, any>>();
  const { setFieldValue, values, errors } = data ?? {};

  const fieldValue = useMemo(() => {
    if (name) {
      return getIn(values, name) ?? '';
    }
    return '';
  }, [name, values]);

  return (
    <Stack
      spacing={1}
      sx={{
        width: fullWidth ? '100%' : 'max-content'
      }}
    >
      {label && <BaseText>{label}</BaseText>}
      <Box sx={{ position: 'relative' }}>
        {Icon && (
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '10px',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Icon />
          </Box>
        )}
        {SuffixIcon && (
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              right: '10px',
              transform: 'translateY(-50%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            onClick={handleSuffixClick}
          >
            <SuffixIcon />
          </Box>
        )}
        <input
          className='input-form'
          placeholder={placeholder}
          {...inputProps}
          style={{
            ...inputProps?.style,
            paddingLeft: Icon ? '3rem' : '1rem',
            paddingRight: SuffixIcon ? '3rem' : '1rem',
            width: fullWidth ? '100%' : 'auto'
          }}
          value={fieldValue}
          onChange={(event) => {
            const val = (event.target as HTMLInputElement).value;
            if (name) {
              setFieldValue(name, val);
            } else if (handleChange) {
              handleChange(event as React.ChangeEvent<HTMLInputElement>);
            }
          }}
          name={name}
        />
      </Box>
      {name && getIn(errors, name) && <CustomErrorMessage message={getIn(errors, name)} />}
    </Stack>
  );
}
