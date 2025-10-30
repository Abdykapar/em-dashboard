import BackButton from '@/components/elements/buttons/BackButton';
import ProfileCard from '@/components/elements/cards/ProfileCard';
import { Stack } from '@mui/material';
import React from 'react';
import ProfileTable from '../profile/ProfileTable';

export default function AdminProfile() {
  return (
    <Stack gap='1rem'>
      <BackButton />

      <ProfileCard />

      <ProfileTable />
    </Stack>
  );
}
