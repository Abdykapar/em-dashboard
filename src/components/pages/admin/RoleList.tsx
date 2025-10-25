/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { GreenButton } from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import ListForm from "@/components/elements/forms/ListForm";
import UserIcon from "@/components/icons/UserIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { RoleInterface, updateModules } from "@/services/role.service";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { Box, Stack } from "@mui/material";
import React, { useContext } from "react";
import { enqueueSnackbar } from "notistack";

export default function RoleList({ roles }: { roles: RoleInterface[] }) {
  const context = useContext(SinglePageContext);
  const value = context?.value;

  const handleSubmit = () => {
    const perms = Object.values(value?.extra_functions ?? {}) as object[];
    updateModules({
      id: value?.role_id,
      name: value?.role_name,
      permissions: perms,
    })
      .then((res) => {
        enqueueSnackbar("Роль успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      })
      .catch((err) => {
        enqueueSnackbar("Ошибка при обновлении роли", {
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      });
  };

  return (
    <CardLayout>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
        <Stack sx={{ display: "flex", gap: "1rem" }}>
          <ContainerTitle title="Роли" Icon={<UserIcon />} />

          <ListForm listItems={roles} />
        </Stack>
        <GreenButton
          label="Сохранить"
          sx={{ width: "150px" }}
          onClick={handleSubmit}
        />
      </Box>
    </CardLayout>
  );
}
