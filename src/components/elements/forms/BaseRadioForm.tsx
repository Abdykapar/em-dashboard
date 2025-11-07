/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { FormControlLabel, Radio, RadioGroup } from '@mui/material';
import React from 'react';

export default function BaseRadioForm({
  options,
  Wrapper,
  name,
  value,
  onChange
}: {
  options: { key: string; title: string }[];
  Wrapper?: React.ElementType;
  name?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>, value: string) => void;
}) {
  return (
    <RadioGroup
      aria-labelledby='demo-radio-buttons-group-label'
      value={value ?? ''}
      name={name || undefined}
      onChange={onChange}
    >
      {options.map((option, index) =>
        Wrapper ? (
          <Wrapper key={index} value={option?.key || option}>
            <FormControlLabel value={option?.key || option} control={<Radio />} label={option.title} />
          </Wrapper>
        ) : (
          <FormControlLabel
            key={index}
            value={option?.key || option}
            control={<Radio />}
            label={option.title}
          />
        )
      )}
    </RadioGroup>
  );
}
