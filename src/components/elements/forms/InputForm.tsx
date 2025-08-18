import { Box, Stack } from "@mui/material";
import React from "react";
import BaseText from "../Texts";

export default function InputForm({
  label,
  fullWidth,
  Icon,
  SuffixIcon,
  placeholder,
  inputProps,
  handleSuffixClick,
  value,
  handleChange,
  name,
}: {
  label?: string;
  fullWidth?: boolean;
  Icon?: React.ElementType | null;
  SuffixIcon?: React.ElementType | null;
  placeholder?: string;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  handleSuffixClick?: () => void;
  value?: string | number;
  handleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
}) {
  return (
    <Stack
      spacing={1}
      sx={{
        width: fullWidth ? '100%' : 'max-content',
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
              justifyContent: 'center',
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
              cursor: 'pointer',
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
            width: fullWidth ? '100%' : 'auto',
          }}
          value={value}
          onChange={handleChange}
          name={name}
        />
      </Box>
    </Stack>
  );
}
