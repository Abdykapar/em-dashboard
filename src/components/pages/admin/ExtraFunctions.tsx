/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import ContainerTitle from "@/components/elements/ContainerTitle";
import RadioForm from "@/components/elements/forms/RadioForm";
import LayerIcon from "@/components/icons/LayerIcon";
import LockIcon, { GreenLockIcon } from "@/components/icons/LockIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { extraFunctionsList } from "@/utils/contstants";
import { Box, Stack } from "@mui/material";
import { useFormikContext } from "formik";
import React, { useEffect, useMemo } from "react";

export default function ExtraFunctions({
  permissions,
}: {
  permissions?: any[];
}) {
  const context = useFormikContext<{
    current: string;
    extra_functions: any;
    permissions: any;
  }>();
  const { values, setFieldValue } = context ?? {};

  const currentPermission = useMemo(
    () => permissions?.find((p: any) => p?.id === values?.current) || "",
    [permissions, values]
  );

  const currentValue = values?.extra_functions?.[currentPermission?.code_name];

  const extraFunctions = useMemo(
    () =>
      currentPermission?.permissions?.map((p: any) => ({
        title: p.codename,
        key: p.id,
      })) || [],
    [currentPermission]
  );

  const defaultExtraFunctionKey = useMemo(
    () => extraFunctions[0]?.key ?? null,
    [extraFunctions]
  );

  useEffect(() => {
    const code = currentPermission?.code_name;
    const id = currentPermission?.id;
    if (!code) return;

    if (!values?.permissions?.[id] && values?.extra_functions?.[code]) {
      setFieldValue(`permissions.${id}`, true);
    }

    if (!values?.permissions?.[id]) return;

    const currentExtra = values?.extra_functions;

    // If already set, do nothing.
    if (
      currentExtra &&
      currentExtra[code] !== undefined &&
      currentExtra[code] !== null
    ) {
      return;
    }

    // Formik's setFieldValue expects a value — pass the new object directly.
    setFieldValue("extra_functions", {
      ...(currentExtra || {}),
      [code]: defaultExtraFunctionKey,
    });
  }, [
    currentPermission?.code_name,
    currentPermission?.id,
    defaultExtraFunctionKey,
    setFieldValue,
    values?.extra_functions,
    values?.permissions,
  ]);

  function Wrapper({
    children,
    value,
  }: {
    children: React.ReactNode;
    value: string;
  }) {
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
        <ContainerTitle title="Доп функции" Icon={<LayerIcon />} />

        {extraFunctionsList.includes(currentPermission?.code_name) ? (
          <RadioForm
            name={`[extra_functions.${currentPermission?.code_name}]`}
            options={extraFunctions}
            Wrapper={Wrapper}
          />
        ) : null}
      </Stack>
    </CardLayout>
  );
}
