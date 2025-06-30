"use client";

import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import BaseText from "@/components/elements/Texts";
import LockIcon, { GreenLockIcon } from "@/components/icons/LockIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { roles } from "@/utils/contstants";
import { Box, Stack } from "@mui/material";
import React, { JSX } from "react";

function RoleItem({
  label,
  Icon,
  name,
}: {
  label: string;
  Icon: JSX.Element;
  name: string;
}) {
  const RoleLabel = () => (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "0.7rem",
        marginLeft: "0.5rem",
      }}
    >
      <Icon />
      <BaseText>{label}</BaseText>
    </Box>
  );
  return (
    <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <LockIcon />
      {/* <GreenLockIcon /> */}
      <CheckboxForm label={<RoleLabel />} name={name} />
    </Box>
  );
}

export default function RoleForm() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <SelectForm label='Роль' />
        {/* <Stack spacing={1}>
          {roles.map((r) => (
            <RoleItem key={r.key} label={r.title} name={r.key} Icon={r.icon} />
          ))}
        </Stack> */}
      </Stack>
    </CardLayout>
  );
}
