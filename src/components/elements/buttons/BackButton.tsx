import ArrowLeft from '@/components/icons/ArrowLeft';
import { Box, IconButton } from '@mui/material';
import { useRouter } from 'next/navigation';
import React from 'react';

export default function BackButton() {
  const router = useRouter();
  return (
    <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
      <IconButton onClick={() => router.back()}>
        <ArrowLeft />
      </IconButton>
    </Box>
  );
}
