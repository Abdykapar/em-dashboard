/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { TextButton } from "@/components/elements/buttons/Buttons";
import SimplePopover from "@/components/elements/SimplePopover";
import DefaultTable from "@/components/elements/table/DefaultTable";
import SettingsIcon from "@/components/icons/SettingsIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { UserInterface } from "@/services/user.service";
import theme from "@/theme";
import { Box, Chip, IconButton, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useCallback, useMemo, useState } from "react";
import { Eye } from "lucide-react";
import useUpdateUser from "@/hooks/service/useUpdateUser";
import EmployeeEditModal from "../EmployeeEditModal";
import Edit2Icon from "@/components/icons/Edit2Icon";

const columns = [
  { key: "name", title: "ФИО", width: "200px" },
  { key: "email", title: "Почта (Логин):", width: "260px" },
  { key: "phone", title: "Номер" },
  { key: "status", title: "Статус" },
  { key: "settings", title: "", width: "10px" },
];

function SettingsButton(props: React.PropsWithChildren) {
  return (
    <IconButton>
      <SettingsIcon {...props} color={theme.palette.primary.main} />
    </IconButton>
  );
}

function Content({
  user,
  fetch,
}: {
  user: UserInterface;
  fetch: (params?: any) => void;
}) {
  const { updateStatus, isLoading } = useUpdateUser();

  const handleStatusChange = useCallback(
    async (status: string) => {
      updateStatus({ status }, user.id).then(() => {
        fetch();
      });
    },
    [updateStatus, user.id, fetch],
  );

  return (
    <>
      <Stack
        sx={{
          backgroundColor: "background.paper",
          borderRadius: "8px",
          padding: "5px 0",
          justifyContent: "flex-start",
        }}
      >
        <TextButton
          disabled={isLoading}
          onClick={() => handleStatusChange("suspended")}
          label="Приостоновить"
        />
        <TextButton
          disabled={isLoading}
          onClick={() => handleStatusChange("active")}
          label="Возобновить"
        />
        <TextButton
          disabled={isLoading}
          onClick={() => handleStatusChange("archived")}
          label="Удалить"
        />
      </Stack>
    </>
  );
}

function Buttons({
  user,
  fetch,
}: {
  user: UserInterface;
  fetch: (params?: any) => void;
}) {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const handleClose = () => {
    setShow(false);
    fetch();
  };
  return (
    <>
      <Box sx={{ display: "flex", gap: "0.5rem" }}>
        <SimplePopover
          Component={SettingsButton}
          Content={() => <Content user={user} fetch={fetch} />}
        />
        <IconButton onClick={() => router.push(`/admin/general/${user.id}`)}>
          <Eye style={{ stroke: theme.palette.primary.main }} />
        </IconButton>
        <IconButton onClick={() => setShow(true)}>
          <Edit2Icon />
        </IconButton>
      </Box>
      <EmployeeEditModal
        openModal={show}
        setOpenModal={handleClose}
        data={user}
      />
    </>
  );
}

const statusNames: { [key: string]: string } = {
  active: "Активные",
  suspended: "Приостановленные",
  archived: "Удаленные",
};

const statusColors: { [key: string]: "success" | "error" | "default" } = {
  active: "success",
  suspended: "default",
  archived: "error",
};

export default function AdminMain({
  data,
  fetch,
  paginationProps,
}: {
  data: UserInterface[];
  fetch: (params?: any) => void;
  paginationProps: any;
}) {
  const rows = useMemo(
    () =>
      data.map((user: UserInterface) => ({
        id: user.id,
        name: `${user.first_name} ${user.last_name}`,
        email: user.username || user.email,
        phone: user.phone,
        status: (
          <Chip
            label={statusNames[user.status] || user.status}
            color={statusColors[user.status] || "default"}
            size="small"
          />
        ),
        settings: <Buttons user={user} fetch={fetch} />,
      })),
    [data, fetch],
  );

  return (
    <CardLayout>
      <DefaultTable
        columns={columns}
        rows={rows}
        paginationProps={paginationProps}
      />
    </CardLayout>
  );
}
