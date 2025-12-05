/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from '@mui/material';
import React from 'react';

export default function CustomErrorMessage({ message }: { message?: string | string[] | any }) {
  return (
    <Box sx={{ color: 'var(--mui-palette-error-main)' }}>
      {Array.isArray(message) ? message.join(', ') : message}
    </Box>
  );
}
