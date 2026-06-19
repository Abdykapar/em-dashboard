/* eslint-disable @typescript-eslint/no-explicit-any */
import ContainerTitle from "@/components/elements/ContainerTitle";
import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import InputForm from "@/components/elements/forms/InputForm";
import BaseText from "@/components/elements/Texts";
import LockIcon, { GreenLockIcon } from "@/components/icons/LockIcon";
import SettingsIcon from "@/components/icons/SettingsIcon";
import TwotoneLayer from "@/components/icons/TwotoneLayer";
import CardLayout from "@/components/layouts/CardLayout";
import { ModuleInterface, UserModule } from "@/services/role.service";
import {
  extraFunctionsList,
  PERMISSION_MAINS,
  permissionLabels,
} from "@/utils/contstants";
import { Box, Stack } from "@mui/material";
import { useFormikContext } from "formik";
import React, { useCallback, useEffect, useMemo } from "react";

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
    code: string,
  ) => void;
}) {
  const context = useFormikContext<{
    current: string;
    extra_functions: any;
    permissions: Record<string, boolean>;
  }>();
  const { values, setFieldValue } = context ?? {};
  const selected = useMemo(() => values?.current === id, [values, id]);
  const currentValue = useMemo(() => values?.permissions?.[id], [values, id]);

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
        {currentValue ? <GreenLockIcon /> : <LockIcon />}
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
  roleModules,
  fetchRoleModules,
}: {
  permissions?: any[];
  roles: any[];
  roleModules: Record<string, UserModule[]>;
  fetchRoleModules: (id: string) => Promise<ModuleInterface>;
}) {
  const context = useFormikContext<{
    permissions?: string[];
    role_name?: string;
    role_id?: string | number;
    extra_functions: any;
  }>();
  const { values, setFieldValue } = context ?? {};

  const init = useCallback(async () => {
    if (values?.role_id) {
      let modules: UserModule[] = roleModules[values.role_id];
      if (!modules) {
        const d = await fetchRoleModules(values.role_id as string);
        modules = d.modules;
      }
      const name = roles.find((r) => r.id === values.role_id)?.name || "";
      setFieldValue("role_name", name);

      const selectedModules = modules.filter((m) => {
        const perms = [m.permissions?.full, ...(m.permissions?.some || [])];
        const curr = PERMISSION_MAINS[m.code_name] ?? [];
        return perms.some((p) => curr.includes(p.codename) && p.value);
      });
      const extraFunctions: any = {};
      selectedModules.forEach((s) => {
        const curr = PERMISSION_MAINS[s.code_name] ?? [];
        const selected = s?.permissions?.full?.value
          ? s?.permissions?.full?.id
          : s?.permissions?.some?.find(
              (p) => p.value && curr.includes(p.codename),
            )?.id;
        extraFunctions[s.code_name] = selected;
      });
      setFieldValue("extra_functions", extraFunctions);
      setFieldValue("current", null);
      setFieldValue(
        "permissions",
        selectedModules.reduce(
          (acc: any, s) => (acc = { ...acc, [s.id]: true }),
          {},
        ),
      );
    }
  }, [fetchRoleModules, roleModules, roles, setFieldValue, values.role_id]);

  useEffect(() => {
    init();
  }, [values.role_id, roles, setFieldValue, permissions, init]);

  const handleRoleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    code: string,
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
          {permissions
            ?.filter((r) => !!permissionLabels[r.code_name])
            .map((r) => (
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
