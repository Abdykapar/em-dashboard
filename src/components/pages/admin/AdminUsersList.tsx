'use client';

import { DefaultTableRowType } from '@/components/elements/table/DefaultTable';
import UsersList from '@/components/elements/UsersList';
import React from 'react';

export default function AdminUsersList({ handleClick }: { handleClick?: (r: DefaultTableRowType) => void }) {
  return <UsersList handleClick={handleClick} />;
}
