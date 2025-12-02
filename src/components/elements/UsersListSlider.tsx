/* eslint-disable @typescript-eslint/no-explicit-any */
import { Stack } from '@mui/material';
import React from 'react';
import SimpleSlider from './forms/SimpleSlider';

export default function UsersListSlider({
  handleClick,
  data
}: {
  handleClick: (user: any) => void;
  data: any[];
}) {
  return (
    <Stack spacing={2}>
      {data &&
        data?.map((user, index) => (
          <SimpleSlider
            key={index}
            handleClick={() => handleClick(user)}
            firstMark={user.full_name}
            lastMark={`${user.total_amount} 100%`}
            midTrack={{
              label: '450 000 40%',
              position: '40%'
            }}
            disabled
          />
        ))}
    </Stack>
  );
}
