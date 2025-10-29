/* eslint-disable @typescript-eslint/no-explicit-any */
import ContainerTitle from "@/components/elements/ContainerTitle";
import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import InputForm from "@/components/elements/forms/InputForm";
import BaseText from "@/components/elements/Texts";
import LockIcon, { GreenLockIcon } from "@/components/icons/LockIcon";
import SettingsIcon from "@/components/icons/SettingsIcon";
import TwotoneLayer from "@/components/icons/TwotoneLayer";
import CardLayout from "@/components/layouts/CardLayout";
import { extraFunctionsList, permissionLabels } from "@/utils/contstants";
import { Box, Stack } from "@mui/material";
import { useFormikContext } from "formik";
import React, { useEffect } from "react";

function RoleItem({
  id,
  Icon,
  name,
  handleRoleChange,
}: {
  id: string;
  Icon?: React.ElementType;
  name: keyof typeof permissionLabels;
  handleRoleChange?: (
    e: React.ChangeEvent<HTMLInputElement>,
    code: string
  ) => void;
}) {
  const context = useFormikContext<{
    current: string;
    extra_functions: any;
    permissions: string[];
  }>();
  const { values, setFieldValue } = context ?? {};
  const selected = values?.current === id;

  const handleExtraFunction = (id: string) => {
    setFieldValue("current", id);
  };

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
        {permissionLabels[name] || name}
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
        {!!values?.extra_functions?.[name] ? <GreenLockIcon /> : <LockIcon />}
        <CheckboxForm
          label={<RoleLabel />}
          name={`permissions.${id}`}
          value={id}
          onChange={(data) => handleRoleChange?.(data, name)}
        />
      </Box>

      {extraFunctionsList.includes(name) && (
        <TwotoneLayer onClick={() => handleExtraFunction(id)} />
      )}
    </Box>
  );
}

export default function RoleSettingsForm({
  permissions,
  roles,
}: {
  permissions?: any[];
  roles: any[];
}) {
  const context = useFormikContext<{
    permissions?: string[];
    role_name?: string;
    role_id?: string | number;
    extra_functions: any;
  }>();
  const { values, setFieldValue } = context ?? {};

  console.log("values", values);

  useEffect(() => {
    if (values?.role_id) {
      const name = roles.find((r) => r.id === values.role_id)?.name || "";
      setFieldValue("role_name", name);

      const activePermPerms =
        roles.find((r) => r.id === values.role_id)?.permissions || [];
      const permIds: string[] = [];
      const extraFunctions: any = {};
      activePermPerms.forEach((p: any) => {
        const currPerm = permissions?.find((perm) =>
          perm.permissions.some((obj: any) => obj.id === p.id)
        );
        if (currPerm) {
          permIds.push(currPerm.id);
          extraFunctions[currPerm.code_name] = p.id;
        }
      });

      const permValues: any = {};
      permIds.forEach((p) => {
        permValues[p] = true;
      });

      setFieldValue("extra_functions", extraFunctions);
      setFieldValue("current", extraFunctions);
      setFieldValue("permissions", permValues);
    }
  }, [values.role_id, roles, setFieldValue, permissions]);

  const handleRoleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    code: string
  ) => {
    const { name, checked, value } = e.target;
    if (setFieldValue) {
      setFieldValue(name, checked);
      setFieldValue("current", checked ? value : null);
      if (!checked) {
        setFieldValue("extra_functions", {
          ...values.extra_functions,
          [code]: null,
        });
      }
    }
  };
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle
          title="Настройка"
          Icon={<SettingsIcon color="var(--mui-palette-primary-main)" />}
        />

        <InputForm name="role_name" label="Наименование" fullWidth />

        <Stack spacing={1}>
          {permissions?.map((r) => (
            <RoleItem
              handleRoleChange={handleRoleChange}
              key={r.id}
              name={r.code_name}
              id={r.id}
            />
          ))}
        </Stack>
      </Stack>
    </CardLayout>
  );
}
