"use client";

import { GreenButton } from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import ListForm from "@/components/elements/forms/ListForm";
import UserIcon from "@/components/icons/UserIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { RoleInterface } from "@/services/role.service";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function RoleList({
  roles,
  fetchRoles,
  loading
}: {
  roles: RoleInterface[];
  fetchRoles: () => Promise<void>;
  loading: boolean;
}) {
  return (
    <CardLayout>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          gap: "1rem"
        }}
      >
        <Stack sx={{ display: "flex", gap: "1rem" }}>
          <ContainerTitle title="Роли" Icon={<UserIcon />} />

          <ListForm fetchRoles={fetchRoles} listItems={roles} name="role_id" />
        </Stack>
        <GreenButton loading={loading} type="submit" label="Сохранить" sx={{ width: "150px" }} />
      </Box>
    </CardLayout>
  );
}
