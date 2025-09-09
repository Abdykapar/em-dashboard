/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { GreenButton } from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import ListForm from "@/components/elements/forms/ListForm";
import UserIcon from "@/components/icons/UserIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { RoleInterface } from "@/services/role.service";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { Box, Stack } from "@mui/material";
import React, { useContext } from "react";

export default function RoleList({ roles }: { roles: RoleInterface[] }) {
  const context = useContext(SinglePageContext);
  const value = context?.value;

  const handleSubmit = () => {
    console.log("submit", value);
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
