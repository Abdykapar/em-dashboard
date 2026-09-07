/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import ConfirmModal from "@/components/elements/ConfirmModal";
import SearchForm from "@/components/elements/forms/SearchForm";
import DefaultTable, {
  DefaultTableColumnType,
} from "@/components/elements/table/DefaultTable";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import ChatIcon from "@/components/icons/ChatIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import ContainerTitle from "@/components/elements/ContainerTitle";
import CardLayout from "@/components/layouts/CardLayout";
import MainLayout from "@/components/layouts/MainLayout";
import { useSupportAgents } from "@/hooks/service/useSupportAgents";
import { useUsersQuery } from "@/hooks/service/useUsersQuery";
import { grantSupportAgent, revokeSupportAgent } from "@/services/support-agent.service";
import { useAppSelector } from "@/store/hooks";
import { JoinStrings } from "@/utils/helpers";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useCallback, useMemo, useState } from "react";

function getAgentUser(row: any) {
  return row?.user && typeof row.user === "object" ? row.user : row;
}

function getAgentUserId(row: any) {
  const user = getAgentUser(row);
  return user?.id ?? row?.user_id ?? row?.id;
}

const columns: DefaultTableColumnType[] = [
  { key: "name", title: "Сотрудник" },
  { key: "email", title: "Email" },
  { key: "phone", title: "Телефон" },
  { key: "actions", title: "Действия" },
];

function GrantAgentForm({ onGranted }: { onGranted: () => void }) {
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const { data: users, fetch: fetchUsers } = useUsersQuery(true, {
    pageSize: 100
  });
  const [error, setError] = useState<string | null>(null);

  const searchResults = useMemo(
    () =>
      users
        .filter((i) => i.id !== currentUser?.id)
        .map((i) => ({
          id: i.id,
          title: JoinStrings([i.first_name, i.last_name]) || i.username,
          subtitle: i.role?.name,
          image: i.profile_picture?.file,
        })),
    [users, currentUser?.id],
  );

  const handleSearch = useCallback(
    (value: string) => {
      fetchUsers({ search: value, pageSize: 100 });
    },
    [fetchUsers],
  );

  const handleSelect = async (result: any) => {
    setError(null);
    try {
      await grantSupportAgent(result.id);
      onGranted();
    } catch (err) {
      console.error("[call-center] Failed to grant support access.", err);
      setError("Не удалось выдать доступ. Попробуйте ещё раз.");
    }
  };

  return (
    <Box sx={{ maxWidth: "360px" }}>
      <SearchForm
        placeholder="Добавить агента..."
        results={searchResults}
        onSearch={handleSearch}
        onSelect={handleSelect}
      />
      {error && (
        <BaseText2 sxStyle={{ color: "var(--mui-palette-error-main)" }}>
          {error}
        </BaseText2>
      )}
    </Box>
  );
}

function AgentActions({
  userId,
  onRevoked,
}: {
  userId: string;
  onRevoked: () => void;
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isRevoking, setIsRevoking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRevoke = async () => {
    setIsRevoking(true);
    setError(null);
    try {
      await revokeSupportAgent(userId);
      setConfirmOpen(false);
      onRevoked();
    } catch (err) {
      console.error("[call-center] Failed to revoke support access.", err);
      setError("Не удалось отозвать доступ. Попробуйте ещё раз.");
    } finally {
      setIsRevoking(false);
    }
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <IconButton onClick={() => setConfirmOpen(true)}>
        <TrashIcon />
      </IconButton>

      {confirmOpen && (
        <ConfirmModal
          open={confirmOpen}
          handleClose={() => setConfirmOpen(false)}
          handleConfirm={handleRevoke}
          isDeleting={isRevoking}
          question="Отозвать доступ?"
          description="Сотрудник больше не будет видеть беседы клиентов."
        />
      )}
      {error && (
        <BaseText2 sxStyle={{ color: "var(--mui-palette-error-main)" }}>
          {error}
        </BaseText2>
      )}
    </Box>
  );
}

function CallCenterPageImpl() {
  const { data, fetch, count, isLoading, currentPage } = useSupportAgents();

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({ page: page - 1 });
    },
    [fetch],
  );

  const rows = useMemo(
    () =>
      data.map((row) => {
        const user = getAgentUser(row);
        const name =
          user?.full_name ||
          JoinStrings([user?.first_name, user?.last_name]) ||
          user?.username ||
          "—";

        return {
          id: row?.id ?? user?.id,
          name,
          email: user?.email ?? "—",
          phone: user?.phone ?? "—",
          actions: (
            <AgentActions userId={getAgentUserId(row)} onRevoked={fetch} />
          ),
        };
      }),
    [data, fetch],
  );

  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <ContainerTitle title="Колл Центр" Icon={<ChatIcon />} />
          <GrantAgentForm onGranted={fetch} />
        </Box>

        {rows.length === 0 && !isLoading ? (
          <BaseText>Пока нет сотрудников с доступом к чатам клиентов.</BaseText>
        ) : (
          <DefaultTable
            rows={rows}
            columns={columns}
            isLoading={isLoading}
            paginationProps={{
              count: Math.ceil((count ?? 0) / 10),
              onChange: handlePagination,
              page: currentPage,
            }}
          />
        )}
      </Stack>
    </CardLayout>
  );
}

export default function CallCenterPage() {
  return (
    <MainLayout>
      <CallCenterPageImpl />
    </MainLayout>
  );
}
