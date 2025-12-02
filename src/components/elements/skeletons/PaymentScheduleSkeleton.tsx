import { Box, Skeleton } from '@mui/material';
import React from 'react';

export default function PaymentScheduleSkeleton() {
  return (
    <Box
      sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1rem', width: '60vw' }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1rem'
        }}
      >
        <Skeleton variant='rectangular' height={'2rem'} sx={{ borderRadius: '8px' }} />
        <Skeleton variant='rectangular' height={'60vh'} sx={{ borderRadius: '8px' }} />
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1rem'
        }}
      >
        <Skeleton variant='rectangular' height={'2rem'} sx={{ borderRadius: '8px' }} />
        <Skeleton variant='rectangular' height={'60vh'} sx={{ borderRadius: '8px' }} />
      </Box>
    </Box>
  );
}
