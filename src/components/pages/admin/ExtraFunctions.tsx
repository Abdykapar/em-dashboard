/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import ContainerTitle from "@/components/elements/ContainerTitle";
import RadioForm from "@/components/elements/forms/RadioForm";
import LayerIcon from "@/components/icons/LayerIcon";
import LockIcon, { GreenLockIcon } from "@/components/icons/LockIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Permission } from "@/services/permission.service";
import { UserModule } from "@/services/role.service";
import { useAppSelector } from '@/store/hooks';
import { extraFunctionsList, OWNER_PERMISSIONS, PERMISSIONS_LABEL } from '@/utils/contstants';
import { Box, Stack } from '@mui/material';
import { useFormikContext } from 'formik';
import React, { useEffect, useMemo } from "react";

export default function ExtraFunctions({ roleModules }: { roleModules: Record<string, UserModule[]> }) {
  const currentUser = useAppSelector((state) => state.user.currentUser);

  const context = useFormikContext<{
    current: string;
    extra_functions: any;
    permissions: any;
    role_id: string;
  }>();
  const { values, setFieldValue } = context ?? {};

  console.log("roleModules", roleModules, values.current);

  const currentPermission = useMemo(() => {
    if (!values?.current || !values?.role_id) return null;
    const r = roleModules[values.role_id].find((r) => r.id === values.current);

    return r ? { ...r, permissions: [r.permissions.full, ...r.permissions.some] } : null;
  }, [roleModules, values]);

  const currentValue = currentPermission?.code_name
    ? values?.extra_functions?.[currentPermission.code_name]
    : undefined;

  const extraFunctions = useMemo(
    () =>
      currentPermission?.permissions?.map((p: Permission) => ({
        title: p.codename,
        key: p.id
      })) || [],
    [currentPermission]
  );

  const filteredOptions = useMemo(
    () =>
      extraFunctions
        .filter((p: { title: string; key: string }) => {
          return currentUser?.is_owner
            ? !!PERMISSIONS_LABEL[p?.title]
            : !OWNER_PERMISSIONS.includes(p?.title) && !!PERMISSIONS_LABEL[p?.title];
        })
        .map((p: { title: string; key: string }) => ({
          ...p,
          title: PERMISSIONS_LABEL[p.title]
        })),
    [currentUser?.is_owner, extraFunctions]
  );

  const defaultExtraFunctionKey = useMemo(() => extraFunctions[0]?.key ?? null, [extraFunctions]);

  const defaultFilteredExtraFunctionKey = useMemo(() => filteredOptions[0]?.key ?? null, [filteredOptions]);

  useEffect(() => {
    const code = currentPermission?.code_name;
    const id = currentPermission?.id;
    if (!code || !id) return;

    if (!values?.permissions?.[id] && values?.extra_functions?.[code]) {
      setFieldValue(`permissions.${id}`, true);
    }

    if (!values?.permissions?.[id]) return;

    const currentExtra = values?.extra_functions;

    // If already set, do nothing.
    if (currentExtra && currentExtra[code] !== undefined && currentExtra[code] !== null) {
      return;
    }

    // Formik's setFieldValue expects a value — pass the new object directly.
    setFieldValue("extra_functions", {
      ...(currentExtra || {}),
      [code]: defaultFilteredExtraFunctionKey || defaultExtraFunctionKey
    });
  }, [
    currentPermission?.code_name,
    currentPermission?.id,
    defaultExtraFunctionKey,
    defaultFilteredExtraFunctionKey,
    setFieldValue,
    values?.extra_functions,
    values?.permissions
  ]);

  function Wrapper({ children, value }: { children: React.ReactNode; value: string }) {
    return (
      <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        {currentValue === value ? <GreenLockIcon /> : <LockIcon />}
        {children}
      </Box>
    );
  }

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title='Доп функции' Icon={<LayerIcon />} />

        {currentPermission?.code_name && extraFunctionsList.includes(currentPermission.code_name) ? (
          <RadioForm
            name={`[extra_functions.${currentPermission.code_name}]`}
            options={filteredOptions}
            Wrapper={Wrapper}
          />
        ) : null}
      </Stack>
    </CardLayout>
  );
}
