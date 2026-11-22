/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import UsersList from "@/components/elements/UsersList";
import React, { useCallback, useState } from "react";
import UserInfoModal from "@/components/elements/UserInfoModal";
import { PaginationProps } from "@mui/material";

export default function AccountingUsersList({
  isLoading,
  data,
  paginationProps,
  count,
  sort,
  onSort,
}: {
  isLoading?: boolean;
  data: any[];
  paginationProps?: PaginationProps;
  count: number;
  sort?: string;
  onSort?: (sort: string) => void;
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
        count={count}
        loadingType={"progress"}
        sort={sort}
        onSort={onSort}
      />
      {open && (
        <UserInfoModal openModal={open} setOpenModal={setOpen} data={client} />
      )}
    </>
  );
}
