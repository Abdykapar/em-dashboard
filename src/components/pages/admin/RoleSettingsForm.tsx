import ContainerTitle from "@/components/elements/ContainerTitle";
import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import InputForm from "@/components/elements/forms/InputForm";
import BaseText from "@/components/elements/Texts";
import LockIcon from "@/components/icons/LockIcon";
import SettingsIcon from "@/components/icons/SettingsIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { roles } from "@/utils/contstants";
import { Box, Stack } from "@mui/material";
import React from "react";

function RoleItem({
  label,
  Icon,
  name,
}: {
  label: string;
  Icon: React.ElementType;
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

export default function RoleSettingsForm() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle
          title='Настройка'
          Icon={<SettingsIcon color='var(--mui-palette-primary-main)' />}
        />

        <InputForm label='Наименование' />

        <Stack spacing={1}>
          {roles.map((r) => (
            <RoleItem key={r.key} label={r.title} name={r.key} Icon={r.icon} />
          ))}
        </Stack>
      </Stack>
    </CardLayout>
  );
}
