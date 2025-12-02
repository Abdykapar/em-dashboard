import { Box, Stack } from '@mui/material';
import React, { ReactNode } from 'react';
import BaseText, { BaseText2, BigText } from '../Texts';

export default function GeneralInfoCard({
  Icon,
  title,
  mainText,
  extra,
  date
}: {
  Icon: ReactNode;
  title: string;
  mainText: string | number;
  extra?: string;
  date: string;
}) {
  return (
    <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {Icon}
        <BaseText>{title}</BaseText>
      </Box>

      <Stack spacing={1}>
        <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <BigText color='var(--mui-palette-text4-main)'>{mainText}</BigText>
          {extra && (
            <Box
              sx={{
                backgroundColor: 'var(--mui-palette-grey-200)',
                padding: '4px 8px',
                color: 'var(--mui-palette-warning-main)',
                borderRadius: '8px'
              }}
            >
              {extra}
            </Box>
          )}
        </Box>

        <BaseText2>{date}</BaseText2>
      </Stack>
    </Box>
  );
}
