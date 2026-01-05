"use client";

import MainLayout from "@/components/layouts/MainLayout";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import NewRoleForm from "./NewRoleForm";
import RoleList from "./RoleList";
import RoleSettingsForm from "./RoleSettingsForm";
import ExtraFunctions from "./ExtraFunctions";
import { getList, RoleInterface, updateModules } from "@/services/role.service";
import {
  getPermissions,
  Permission,
  PermissionInterface,
} from "@/services/permission.service";
import * as yup from "yup";
import FormikForm from "@/components/elements/forms/FormikForm";
import { enqueueSnackbar } from "notistack";
import RoleSkeleton from "@/components/elements/skeletons/RoleSkeleton";

const schema = yup.object({
  role_name: yup.string(),
  role_id: yup.string(),
  permissions: yup.object(),
  extra_functions: yup.object(),
});

interface RolePageProps {
  extra_functions: object;
  role_id: string;
  role_name: string;
}

function RoleForm({
  handleSubmit,
  roles,
  permissions,
  fetchRoles
}: {
  handleSubmit: (values: RolePageProps) => void;
  roles: RoleInterface[];
  permissions: PermissionInterface[];
  fetchRoles: () => Promise<void>;
}) {
  return (
    <FormikForm
      init={{
        role_id: roles[0]?.id || '',
        role_name: '',
        permissions: null,
        extra_functions: {}
      }}
      schema={schema}
      handleSubmit={handleSubmit}
    >
      <Box
        sx={{
          display: 'grid',
          gap: '1rem',
          gridTemplateColumns: '1fr 1fr 1fr'
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateRows: '200px auto',
            gap: '1rem'
          }}
        >
          <NewRoleForm fetchRoles={fetchRoles} />
          <RoleList fetchRoles={fetchRoles} roles={roles} />
        </Box>
        <RoleSettingsForm roles={roles} permissions={permissions} />
        <ExtraFunctions permissions={permissions} />
      </Box>
    </FormikForm>
  );
}

function RolePageImpl() {
  const [roles, setRoles] = useState<RoleInterface[]>([]);
  const [permissions, setPermissions] = useState<PermissionInterface[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRoles = async () => {
    const { results } = await getList();
    setRoles(results?.sort((a, b) => (a?.name || '').localeCompare(b?.name || '')) || []);
  };

  const fetchAll = async () => {
    setLoading(true);
    const perms = await getPermissions();
    setPermissions(perms.modules);
    await fetchRoles();
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleSubmit = (values: RolePageProps) => {
    const perms = Object.values(values?.extra_functions ?? {}) as Permission[];
    updateModules({
      id: values?.role_id,
      name: values?.role_name,
      permissions: perms.filter((i) => i)
    })
      .then(() => {
        enqueueSnackbar('Роль успешно обновлена', {
          variant: 'success',
          anchorOrigin: { vertical: 'top', horizontal: 'right' }
        });
      })
      .catch(() => {
        enqueueSnackbar('Ошибка при обновлении роли', {
          variant: 'error',
          anchorOrigin: { vertical: 'top', horizontal: 'right' }
        });
      });
  };

  return loading ? (
    <RoleSkeleton />
  ) : (
    <RoleForm handleSubmit={handleSubmit} roles={roles} permissions={permissions} fetchRoles={fetchRoles} />
  );
}

export default function RolePage() {
  return (
    <MainLayout>
      <RolePageImpl />
    </MainLayout>
  );
}
