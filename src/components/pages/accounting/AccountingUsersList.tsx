/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import UsersList from '@/components/elements/UsersList';
import React, { useCallback, useState } from 'react';
import UserInfoModal from '@/components/elements/UserInfoModal';

export default function AccountingUsersList() {
  const [open, setOpen] = useState(false);
  const handleClick = useCallback((r: any) => {
    console.log(r);
    setOpen(true);
  }, []);

  return (
    <>
      <UsersList handleClick={handleClick} />
      <UserInfoModal openModal={open} setOpenModal={setOpen} />
    </>
  );
}
