/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import UsersList from "@/components/elements/UsersList";
import React, { useCallback, useEffect, useState } from "react";
import UserInfoModal from "@/components/elements/UserInfoModal";
import { useClientsList } from "@/hooks/service/useClientsList";
import { Tab } from "@/components/elements/Tabs";
import { PaginationProps } from "@mui/material";

export default function AccountingUsersList({
  isLoading,
  data,
  paginationProps,
}: {
  isLoading: boolean;
  data: any[];
  paginationProps: PaginationProps;
}) {
  const [open, setOpen] = useState(false);
  const [client, setClient] = useState<any>(null);

  const handleClick = useCallback((r: any) => {
    setClient(r.data);
    setOpen(true);
  }, []);

  return (
    <>
      <UsersList
        paginationProps={paginationProps}
        handleClick={handleClick}
        data={data}
        isLoading={isLoading}
      />
      <UserInfoModal openModal={open} setOpenModal={setOpen} data={client} />
    </>
  );
}
