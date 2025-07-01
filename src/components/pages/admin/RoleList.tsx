"use client";

import ContainerTitle from "@/components/elements/ContainerTitle";
import ListForm from "@/components/elements/forms/ListForm";
import UserIcon from "@/components/icons/UserIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Stack } from "@mui/material";
import React, { useState } from "react";

export default function RoleList() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  return (
    <CardLayout>
      <Stack sx={{ display: "flex", gap: "1rem" }}>
        <ContainerTitle title='Роли' Icon={<UserIcon />} />

        <ListForm
          listItems={["Директор & CEO", "Администратор", "Бухгалтер"]}
          onSelect={(item) => setSelectedRole(item)}
          selected={selectedRole}
        />
      </Stack>
    </CardLayout>
  );
}
