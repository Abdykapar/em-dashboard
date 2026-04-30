import BackButton from '@/components/elements/buttons/BackButton';
import { Box, Stack } from '@mui/material';
import React, { useEffect } from 'react';
import ClientInfoCard from './ClientInfoCard';
import ClientCredencialsForm from './ClientCredencialsForm';
import PaymentScheduleCard from './PaymentScheduleCard';
import { useClientQuery } from '@/hooks/service/useClientQuery';
import { useParams } from 'next/navigation';
import { useSingleUser } from '@/hooks/service/useSingleUser';

export default function ClientInfoPage() {
  const params = useParams<{ id: string }>();
  const { data } = useClientQuery(params.id);
  const { data: user, fetch } = useSingleUser(null);

  useEffect(() => {
    if (data?.user && typeof data?.user === "string") {
      fetch(data?.user);
    }
  }, [data]);

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
      <Stack spacing={2}>
        <BackButton />
        <ClientInfoCard data={data} />
        <ClientCredencialsForm email={user?.email} />
      </Stack>

      <PaymentScheduleCard data={data?.payment_schedules} />
    </Box>
  );
}
