'use client';

import BackButton from '@/components/elements/buttons/BackButton';
import ProfileCard from '@/components/elements/cards/ProfileCard';
import { Stack } from '@mui/material';
import React from 'react';
import ProfileTable from '../profile/ProfileTable';
import { useSingleUser } from '@/hooks/service/useSingleUser';
import { useParams } from 'next/navigation';

export default function AdminProfile() {
  const params = useParams<{ id: string }>();

  const { data, fetch } = useSingleUser(params.id, true);

  if (!data) return;

  return (
    <Stack gap='1rem'>
      <BackButton />

      <ProfileCard data={data} onUpdate={() => fetch(params.id)} />

      <ProfileTable userId={data.id} />
    </Stack>
  );
}
