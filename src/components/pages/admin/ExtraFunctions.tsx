"use client";

import ContainerTitle from "@/components/elements/ContainerTitle";
import RadioForm from "@/components/elements/forms/RadioForm";
import LayerIcon from "@/components/icons/LayerIcon";
import LockIcon from "@/components/icons/LockIcon";
import CardLayout from "@/components/layouts/CardLayout";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { extraFunctionsList, PERMISSIONS } from "@/utils/contstants";
import { Box, Stack } from "@mui/material";
import React, { useContext, useEffect, useMemo } from "react";

export default function ExtraFunctions({
  permissions,
}: {
  permissions?: any[];
}) {
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};

  const currentPermission = useMemo(
    () => permissions?.find((p: any) => p?.id === value?.current) || "",
    [value?.current, permissions]
  );

  const extraFunctions = useMemo(
    () =>
      currentPermission?.permissions?.map((p: any) => ({
        title: p.codename,
        key: p.id,
      })) || [],
    [currentPermission]
  );

  console.log("extraFunctions", value);

  useEffect(() => {
    if (
      !value?.extra_functions?.[currentPermission?.code_name] &&
      currentPermission
    ) {
      setValue &&
        setValue((s: any) => ({
          ...s,
          extra_functions: {
            ...s.extra_functions,
            [currentPermission.code_name]: extraFunctions[0]?.key || null,
          },
        }));
    }
  }, [value?.current]);

  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <LockIcon />
        {/* <GreenLockIcon /> */}
        {children}
      </Box>
    );
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    console.log("extra function changed", event.target.value);
    setValue &&
      setValue((s: any) => ({
        ...s,
        extra_functions: {
          ...s.extra_functions,
          [currentPermission.code_name]: event.target.value,
        },
      }));
  }

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Доп функции" Icon={<LayerIcon />} />

        {extraFunctionsList.includes(currentPermission?.code_name) ? (
          <RadioForm
            value={value?.extra_functions?.[currentPermission?.code_name] || ""}
            name={currentPermission?.code_name}
            options={extraFunctions}
            Wrapper={Wrapper}
            handleChange={handleChange}
          />
        ) : null}
      </Stack>
    </CardLayout>
  );
}
