"use client";

import MainLayout from "@/components/layouts/MainLayout";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import NewRoleForm from "./NewRoleForm";
import RoleList from "./RoleList";
import RoleSettingsForm from "./RoleSettingsForm";
import ExtraFunctions from "./ExtraFunctions";
import { getList, RoleInterface } from "@/services/role.service";
import SinglePageContext from "@/utils/context/SinglePageContext";
import {
  getPermissions,
  PermissionInterface,
} from "@/services/permission.service";
import { GreenButton } from "@/components/elements/buttons/Buttons";

// const schema = yup.object({
//   role_name: yup.string(),
//   role_id: yup.string(),
//   permissions: yup.array(),
// });

function RolePageImpl() {
  const [roles, setRoles] = useState<RoleInterface[]>([]);
  const [permissions, setPermissions] = useState<PermissionInterface[]>([]);

  const fetchRoles = async () => {
    const perms = await getPermissions();
    console.log("perms", perms);
    setPermissions(perms.modules);
    const { results } = await getList();
    setRoles(results);
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  return (
    <MainLayout>
      <Box
        sx={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "1fr 1fr 1fr",
        }}
      >
        <Box
          sx={{ display: "grid", gridTemplateRows: "200px auto", gap: "1rem" }}
        >
          <NewRoleForm />
          <RoleList roles={roles} />
        </Box>
        <RoleSettingsForm permissions={permissions} />
        <ExtraFunctions permissions={permissions} />
      </Box>
    </MainLayout>
  );
}

export default function RolePage() {
  const [value, setValue] = useState({
    role_name: "",
    role_id: "",
    permissions: [],
  });
  //   const handleSubmit = useCallback(() => {}, []);

  return (
    // <FormikForm
    //   init={{ role_name: "", role_id: "", permissions: [] }}
    //   schema={schema}
    //   handleSubmit={handleSubmit}
    // >
    <SinglePageContext value={{ value, setValue }}>
      <RolePageImpl />
    </SinglePageContext>
    // </FormikForm>
  );
}
