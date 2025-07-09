"use client";

import UsersList from "@/components/elements/UsersList";
import React, { useCallback, useState } from "react";
import UserInfoModal from "@/components/elements/UserInfoModal";

export default function AccountingUsersList() {
  const [open, setOpen] = useState(false);
  const handleClick = useCallback(() => {
    setOpen(true);
  }, []);

  return (
    <>
      <UsersList handleClick={handleClick} />
      <UserInfoModal openModal={open} setOpenModal={setOpen} />
    </>
  );
}
