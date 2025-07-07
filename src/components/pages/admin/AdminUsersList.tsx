"use client";

import UsersList from "@/components/elements/UsersList";
import React from "react";

export default function AdminUsersList({
  handleClick,
}: {
  handleClick?: (event: React.MouseEvent<HTMLTableRowElement>) => void;
}) {
  return <UsersList handleClick={handleClick} />;
}
