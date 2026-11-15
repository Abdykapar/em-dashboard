'use client';

import BasePagination from '@/components/elements/BasePagination';
import TableContent from '@/components/elements/table/TableContent';
import TableHeader from '@/components/elements/table/TableHeader';
import { useActivityLogsList } from '@/hooks/service/useActivityLogsList';
import {
  activityActionColor,
  activityActionNames,
  activitySectionNames,
} from '@/services/activity.service';
import { formatDate } from '@/utils/helpers';
import { Chip, Stack } from '@mui/material';
import React, { useEffect, useMemo, useState } from 'react';

const PAGE_SIZE = 10;

const columns = [
  { key: 'action', title: 'Действия', width: '150px' },
  { key: 'record', title: 'Запись' },
  { key: 'section', title: 'Раздел', width: '200px' },
  { key: 'time', title: 'Время', width: '200px' }
];

export default function ProfileTable({ userId }: { userId: string }) {
  const { data, count, fetch } = useActivityLogsList(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
    fetch({ user: userId, limit: PAGE_SIZE, offset: 0 });
  }, [userId]);

  const rows = useMemo(
    () =>
      data?.map((log) => ({
        action: (
          <Chip
            label={activityActionNames[log.action] ?? log.action}
            color={activityActionColor[log.action]}
          />
        ),
        record: log.object_repr,
        section: activitySectionNames[log.content_type] ?? log.content_type,
        time: formatDate(log.timestamp)
      })) ?? [],
    [data]
  );

  const handlePagination = (e: React.ChangeEvent<unknown>, nextPage: number) => {
    setPage(nextPage);
    fetch({ user: userId, limit: PAGE_SIZE, offset: (nextPage - 1) * PAGE_SIZE });
  };

  const pageCount = Math.ceil(count / PAGE_SIZE);

  return (
    <Stack className='profile-card' spacing={2}>
      <TableHeader columns={columns} />
      <TableContent columns={columns} rows={rows} />
      {pageCount > 1 && (
        <BasePagination count={pageCount} page={page} onChange={handlePagination} />
      )}
    </Stack>
  );
}
