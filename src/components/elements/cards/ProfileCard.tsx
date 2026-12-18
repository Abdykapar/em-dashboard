/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Box, IconButton, Stack } from "@mui/material";
import React, { useCallback, useState } from "react";
import BaseText, { BaseText2 } from "../Texts";
import PrimaryButton, { SecondaryButton } from "../buttons/Buttons";
import FilterIcon from "@/components/icons/FilterIcon";
import CloseSquare from "@/components/icons/CloseSquare";
import { useRouter } from "next/navigation";
import { UserInterface } from "@/services/user.service";
import useUpdateUser from "@/hooks/service/useUpdateUser";
import ConfirmModal from "../ConfirmModal";

function UserInfo({ data }: { data?: UserInterface; showRating?: boolean }) {
  const { first_name, last_name, role, phone } = data ?? {};
  return (
    <Box sx={{ display: "flex", gap: "40px" }}>
      <img
        alt=""
        className="profile-card__avatar"
        src={data?.profile_picture?.file}
      />
      <Stack spacing={2}>
        <Stack spacing={1}>
          <BaseText2>ФИО:</BaseText2>
          <BaseText>{`${first_name} ${last_name}`}</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>Должность:</BaseText2>
          <BaseText>{role?.name}</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>Зарплата:</BaseText2>
          <BaseText>{data?.salary} сом</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>Номер Тел:</BaseText2>
          <BaseText>{phone}</BaseText>
        </Stack>
      </Stack>
      {/* <Stack spacing={2}>
        {showRating && (
          <Stack spacing={1}>
            <BaseText2>Бал:</BaseText2>
            <UserRating title="8.5" />
          </Stack>
        )}
        <Stack spacing={1}>
          <BaseText2>Сделки за март:</BaseText2>
          <BaseText>3</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>Сделки за весь период:</BaseText2>
          <BaseText>15</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>В рейтинге за март:</BaseText2>
          <BaseText>4</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>В рейтинге за весь период:</BaseText2>
          <BaseText>6</BaseText>
        </Stack>
      </Stack> */}
    </Box>
  );
}

export default function ProfileCard({
  data,
  onUpdate,
}: {
  data: UserInterface;
  onUpdate?: () => void;
}) {
  const router = useRouter();
  const { updateStatus, isLoading } = useUpdateUser();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleStatusChange = useCallback(
    (status: string) =>
      updateStatus({ status }, data.id).then(() => {
        setConfirmDelete(false);
        onUpdate?.();
      }),
    [updateStatus, data.id, onUpdate],
  );

  return (
    <div className="profile-card">
      <UserInfo data={data} />

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "flex-end" }}>
          <IconButton onClick={() => router.push(`/funnel/${data.id}`)}>
            <FilterIcon color="var(--mui-palette-info-main)" />
          </IconButton>
          {/* <IconButton>
            <PeopleIcon />
          </IconButton> */}
        </Box>
        <Stack spacing={1}>
          <PrimaryButton
            label="Активировать"
            disabled={isLoading || data.status === "active"}
            onClick={() => handleStatusChange("active")}
          />
          <SecondaryButton
            label="Удалить"
            disabled={isLoading || data.status === "archived"}
            onClick={() => setConfirmDelete(true)}
          />
        </Stack>
      </Box>

      <ConfirmModal
        open={confirmDelete}
        question="Удалить сотрудника?"
        description={`${data.first_name} ${data.last_name} будет перемещен в удаленные.`}
        handleClose={() => setConfirmDelete(false)}
        handleConfirm={() => handleStatusChange("archived")}
        isDeleting={isLoading}
      />
    </div>
  );
}

export function ProfileModalCard({
  data,
  close,
}: {
  data: any;
  close: () => void;
}) {
  const router = useRouter();
  return (
    <div className="profile-card">
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <UserInfo data={data} />
        <IconButton onClick={close}>
          <CloseSquare color="var(--mui-palette-grey-300)" />
        </IconButton>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "flex-end" }}>
          <IconButton onClick={() => router.push(`/funnel/${data.id}`)}>
            <FilterIcon color="var(--mui-palette-info-main)" />
          </IconButton>
          {/* <IconButton>
            <PeopleIcon />
          </IconButton> */}
        </Box>
      </Box>
    </div>
  );
}
