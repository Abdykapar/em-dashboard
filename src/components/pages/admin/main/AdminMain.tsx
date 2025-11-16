/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import DefaultTable from "@/components/elements/table/DefaultTable";
import TableContent from "@/components/elements/table/TableContent";
import TableHeader from "@/components/elements/table/TableHeader";
import SettingsIcon from "@/components/icons/SettingsIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { UserInterface } from "@/services/user.service";
import theme from "@/theme";
import { Chip } from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useMemo } from "react";

const columns = [
  { key: "name", title: "ФИО", width: "200px" },
  { key: "email", title: "Почта", width: "260px" },
  { key: "phone", title: "Номер" },
  { key: "status", title: "Статус" },
  { key: "settings", title: "", width: "60px" },
];

export default function AdminMain({ data }: { data: UserInterface[] }) {
  const router = useRouter();

  const handleSettings = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("settings");
  };

  const rows = useMemo(
    () =>
      data.map((user: UserInterface) => ({
        id: user.id,
        name: `${user.first_name} ${user.last_name}`,
        email: user.email,
        phone: user.phone,
        status: (
          <Chip
            label={user.status === "active" ? "Активен" : "Не активен"}
            color={user.status === "active" ? "success" : "error"}
            size="small"
          />
        ),
        settings: (
          <SettingsIcon
            color={theme.palette.primary.main}
            onClick={handleSettings}
          />
        ),
      })),
    [data]
  );

  const handleClick = (item: any) => {
    router.push(`/admin/general/${item.id}`);
  };
  return (
    <CardLayout>
      {/* <TableHeader columns={columns} />
      <TableContent columns={columns} rows={rows} handleClick={handleClick} /> */}

      <DefaultTable columns={columns} rows={rows} handleClick={handleClick} />
    </CardLayout>
  );
}
