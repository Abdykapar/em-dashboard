"use client";

import UsersList from "@/components/elements/UsersList";
import React, { useCallback, useState } from "react";
import AccountingInfoModal from "./AccountingInfoModal";

export default function AccountingUsersList() {
  const [open, setOpen] = useState(false);
  const handleClick = useCallback(() => {
    setOpen(true);
  }, []);

  return (
    <>
      <UsersList handleClick={handleClick} />
      <AccountingInfoModal openModal={open} setOpenModal={setOpen} />
    </>
  );
}
