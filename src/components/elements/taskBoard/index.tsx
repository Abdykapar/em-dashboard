"use client";

import { Box, IconButton, Stack } from "@mui/material";
import React from "react";
import BaseText, { BaseText2, BaseTitle } from "../Texts";
import DotsIcon from "@/components/icons/DotsIcon";
import Avatar from "../UserAvatar";
import useModalHook from "@/hooks/useModalHook";
import FunnelFormModal from "@/components/pages/funnel/FunnelFormModal";

function BoardSummary() {
  return (
    <Box className='board-summary'>
      <BaseText2>23 карточек</BaseText2>
    </Box>
  );
}

function BoardHeader({ title = "Новые клиенты" }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <BaseTitle>{title}</BaseTitle>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        {/* <IconButton>
          <PlusIcon />
        </IconButton> */}
        <IconButton>
          <DotsIcon />
        </IconButton>
      </Box>
    </Box>
  );
}

interface BoardCardProps {
  handleClick?: () => void;
}

export function BoardCard({ handleClick }: BoardCardProps) {
  return (
    <Stack
      className={`board-card ${handleClick ? "clickable" : ""}`}
      spacing={1}
      onClick={handleClick}
    >
      <BaseText>Анна Сергеевна</BaseText>
      <BaseText2>+996 555 555 555</BaseText2>
      <Avatar title='Мирлан Русланов' />
      <Box
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          display: "flex",
        }}
      >
        <DotsIcon width={16} height={16} style={{ cursor: "pointer" }} />

        <BaseText2>02.08.2025</BaseText2>
      </Box>
    </Stack>
  );
}

function Board({
  title,
  handleClick,
}: {
  title: string;
  handleClick?: () => void;
}) {
  return (
    <>
      <Stack className='board-wrapper' spacing={2}>
        <Stack className='board'>
          <BoardHeader title={title} />
          <Stack spacing={1}>
            <BoardCard handleClick={handleClick} />
            <BoardCard handleClick={handleClick} />
          </Stack>
        </Stack>
        <BoardSummary />
      </Stack>
    </>
  );
}

export default function TaskBoard() {
  const { Modal, setOpen } = useModalHook(FunnelFormModal);
  return (
    <>
      <Box sx={{ display: "flex", gap: "1rem" }}>
        <Board title='Новые клиенты' handleClick={() => setOpen(true)} />
        <Board title='В обработке' />
        <Board title='Подготовка документов' />
      </Box>

      <Modal />
    </>
  );
}
