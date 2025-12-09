/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import UsersList from "@/components/elements/UsersList";
import React, { useCallback, useEffect, useState } from "react";
import UserInfoModal from "@/components/elements/UserInfoModal";
import { useClientsList } from "@/hooks/service/useClientsList";
import { Tab } from "@/components/elements/Tabs";

export default function AccountingUsersList({
  isLoading,
  data,
}: {
  isLoading: boolean;
  data: any[];
}) {
  const [open, setOpen] = useState(false);
  const [client, setClient] = useState<any>(null);

  const handleClick = useCallback((r: any) => {
    setClient(r.data);
    setOpen(true);
  }, []);

  return (
    <>
      <UsersList handleClick={handleClick} data={data} isLoading={isLoading} />
      <UserInfoModal openModal={open} setOpenModal={setOpen} data={client} />
    </>
  );
}
