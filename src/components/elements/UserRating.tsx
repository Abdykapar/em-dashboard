import { Box } from '@mui/material';
import React from 'react';
import BaseText from './Texts';
import StarIcon from '../icons/StarIcon';

export default function UserRating({ title }: { title: string | number }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <BaseText>{title}</BaseText>

      <StarIcon />
    </Box>
  );
}
