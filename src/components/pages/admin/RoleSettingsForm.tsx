/* eslint-disable @typescript-eslint/no-explicit-any */
import ContainerTitle from "@/components/elements/ContainerTitle";
import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import InputForm from "@/components/elements/forms/InputForm";
import BaseText from "@/components/elements/Texts";
import LockIcon, { GreenLockIcon } from "@/components/icons/LockIcon";
import SettingsIcon from "@/components/icons/SettingsIcon";
import TwotoneLayer from "@/components/icons/TwotoneLayer";
import CardLayout from "@/components/layouts/CardLayout";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { extraFunctionsList, permissionLabels } from "@/utils/contstants";
import { Box, Stack } from "@mui/material";
import React, { useContext } from "react";

function RoleItem({
  label,
  Icon,
  name,
  handleRoleChange,
  value,
}: {
  label: keyof typeof permissionLabels;
  Icon?: React.ElementType;
  name: string;
  handleRoleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string | number | readonly string[] | undefined;
}) {
  const context = useContext(SinglePageContext);
  const { value: contextValue, setValue } = context ?? {};
  const selected = contextValue?.current === name;
  const RoleLabel = () => (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "0.7rem",
        marginLeft: "0.5rem",
      }}
    >
      {Icon && <Icon />}
      <BaseText sxStyle={selected ? { color: "info.main" } : {}}>
        {permissionLabels[label] || label}
      </BaseText>
    </Box>
  );
  return (
    <Box
      sx={{
        display: "flex",
        gap: "0.5rem",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 0.5rem",
        ...(selected
          ? { backgroundColor: "grey.200", borderRadius: "8px" }
          : null),
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        {contextValue?.permissions?.includes(name) ? (
          <GreenLockIcon />
        ) : (
          <LockIcon />
        )}
        <CheckboxForm
          label={<RoleLabel />}
          name={name}
          handleChange={(e) => handleRoleChange?.(e)}
          value={value}
        />
      </Box>

      {extraFunctionsList.includes(label) && <TwotoneLayer />}
    </Box>
  );
}

export default function RoleSettingsForm({
  permissions,
}: {
  permissions?: any[];
}) {
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};

  const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    if (setValue) {
      setValue((s: any) => {
        const permissions = s.permissions || [];
        if (checked) {
          return { ...s, permissions: [...permissions, name], current: name };
        } else {
          return {
            ...s,
            permissions: permissions.filter((p: string) => p !== name),
            current: null,
          };
        }
      });
    }
  };
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle
          title="Настройка"
          Icon={<SettingsIcon color="var(--mui-palette-primary-main)" />}
        />

        <InputForm
          name="role_name"
          label="Наименование"
          fullWidth
          value={value?.role_name}
          handleChange={(e) =>
            setValue &&
            setValue((s: any) => ({ ...s, role_name: e.target.value }))
          }
        />

        <Stack spacing={1}>
          {permissions?.map((r) => (
            <RoleItem
              handleRoleChange={handleRoleChange}
              key={r.id}
              label={r.code_name}
              name={r.id}
            />
          ))}
        </Stack>
      </Stack>
    </CardLayout>
  );
}
