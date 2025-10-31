'use client';

import BackButton from '@/components/elements/buttons/BackButton';
import PrimaryButton, { TextButton } from '@/components/elements/buttons/Buttons';
import MainLayout from '@/components/layouts/MainLayout';
import { Box, Stack } from '@mui/material';
import React from 'react';
import TaskBoard from '@/components/elements/taskBoard';
import Auth from '@/utils/Auth';

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Stack gap='1rem'>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Box sx={{ display: 'flex', gap: '1rem' }}>
              <BackButton />
              <PrimaryButton label='Рабочий' />
              <TextButton label='Архив' />
            </Box>

            <Box sx={{ display: 'flex', gap: '0.5rem' }}>
              <Box>К: 45</Box>
              <Box>О: 134</Box>
              <Box>П: 13</Box>
              <Box>УС: 13</Box>
            </Box>
          </Box>

          <TaskBoard />
        </Stack>
      </MainLayout>
    </Auth>
  );
}
