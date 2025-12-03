'use client';

import { Box, Slider, Stack } from '@mui/material';
import React from 'react';
import { BaseText2 } from '../Texts';

const styles = {
  '.MuiSlider-markLabel': {
    top: '-15px',
    color: 'text.primary'
  },
  '.MuiSlider-track': {
    backgroundColor: '#A3F1B7',
    borderColor: '#A3F1B7'
  },
  '.MuiSlider-rail': {
    backgroundColor: '#EEEFF2'
  },
  '.MuiSlider-mark': {
    backgroundColor: 'inherit'
  },
  '.MuiSlider-thumb': {
    backgroundColor: '#2BA81D'
  },
  height: '8px'
};

export default function SimpleSlider({
  min = 0,
  max = 100,
  value,
  firstMark,
  lastMark,
  midTrack,
  disabled,
  handleClick
}: {
  min?: number;
  max?: number;
  value: number;
  firstMark?: string | number;
  lastMark?: string | number;
  midTrack?: { label: string; position: number };
  disabled?: boolean;
  handleClick?: () => void;
}) {
  return (
    <Stack onClick={handleClick} sx={{ cursor: handleClick ? 'pointer' : 'default' }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative'
        }}
      >
        <BaseText2>{firstMark}</BaseText2>
        <BaseText2
          sxStyle={{
            left: Math.min(Math.max(midTrack?.position ?? 0, 1), 85) + '%',
            position: 'absolute',
            transform: 'translateX(-50%)',
            top: (midTrack?.position ?? 0) < 25 ? '-15px' : '0'
          }}
        >
          {midTrack?.label}
        </BaseText2>
        <BaseText2>{lastMark}</BaseText2>
      </Box>
      <Slider
        min={min}
        max={max}
        value={value}
        aria-label='Default'
        valueLabelDisplay='auto'
        sx={styles}
        disabled={disabled}
      />
    </Stack>
  );
}
