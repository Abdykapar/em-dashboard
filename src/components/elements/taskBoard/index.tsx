/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Box, IconButton, Stack } from "@mui/material";
import React, { useMemo } from "react";
import BaseText, { BaseText2, BaseTitle } from "../Texts";
import DotsIcon from "@/components/icons/DotsIcon";
import Avatar from "../UserAvatar";
import useModalHook from "@/hooks/useModalHook";
import FunnelFormModal from "@/components/pages/funnel/FunnelFormModal";
import PlusIcon from "@/components/icons/PlusIcon";
import { useAppSelector } from "@/store/hooks";
import { selectSelectedModules } from "@/store/slices/userSlice";
import { FUNNEL_STATUSES } from "@/utils/contstants";
import Edit2Icon from "@/components/icons/Edit2Icon";
import { formatDate } from "@/utils/helpers";
import { Eye } from "lucide-react";

function BoardSummary({ count }: { count: number }) {
  return (
    <Box className="board-summary">
      <BaseText2>{count} карточек</BaseText2>
    </Box>
  );
}

function BoardHeader({
  title = "Новые клиенты",
  handleAdd,
}: {
  title: string;
  handleAdd?: () => void;
}) {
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
        {handleAdd && (
          <IconButton onClick={handleAdd}>
            <PlusIcon />
          </IconButton>
        )}
        <IconButton>
          <DotsIcon />
        </IconButton>
      </Box>
    </Box>
  );
}

interface BoardCardProps {
  handleClick?: () => void;
  item: any;
  readonly?: boolean;
}

export function BoardCard({ handleClick, item, readonly }: BoardCardProps) {
  const manager = useMemo(() => {
    if (item.manager) {
      return `${item.manager.first_name} ${item.manager.last_name}`;
    }
    return "";
  }, [item.manager]);

  const createdDate = useMemo(() => {
    if (!item.created) return "";

    return formatDate(item.created);
  }, [item.created]);

  return (
    <Stack className={`board-card`} spacing={2}>
      <BaseText>{item.full_name}</BaseText>
      <BaseText2>{item.phone_number}</BaseText2>
      <Avatar title={manager} link={item.manager?.profile_picture?.file} />
      <Box
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          display: "flex",
        }}
      >
        <div>
          {!readonly && (
            <Edit2Icon style={{ cursor: "pointer" }} onClick={handleClick} />
          )}
          {readonly && (
            <Eye style={{ cursor: "pointer" }} onClick={handleClick} />
          )}
        </div>

        <BaseText2>{createdDate}</BaseText2>
      </Box>
    </Stack>
  );
}

function Board({
  title,
  handleClick,
  handleAdd,
  items,
  readonly,
}: {
  title: string;
  handleClick?: (item: any) => void;
  handleAdd?: () => void;
  items: any[];
  readonly?: boolean;
}) {
  return (
    <>
      <Stack className="board-wrapper">
        <Stack className="board" spacing={2}>
          <BoardHeader handleAdd={handleAdd} title={title} />
          <Stack spacing={1}>
            {items.map((item, index) => (
              <BoardCard
                key={index}
                item={item}
                handleClick={() => handleClick?.(item)}
                readonly={readonly}
              />
            ))}
          </Stack>
        </Stack>
        <BoardSummary count={items.length} />
      </Stack>
    </>
  );
}

const permissions = ["full_sales_funnels_access", "manage_sales_funnels"];

export default function TaskBoard({
  data,
  fetch,
}: {
  data?: any;
  fetch?: () => void;
}) {
  const { Modal, setOpen } = useModalHook(FunnelFormModal);
  const [currentItem, setCurrentItem] = React.useState(null);
  const selectedModules = useAppSelector(selectSelectedModules);
  const perms = useMemo(() => {
    return selectedModules?.reduce(
      (acc: any[], item) =>
        (acc = [
          ...acc,
          ...[item.permissions?.full, ...item.permissions?.some],
        ]),
      [],
    );
  }, [selectedModules]);
  const isManagerProdaj = useMemo(
    () => perms?.some((i) => permissions.includes(i.codename)),
    [perms],
  );

  const newItems = useMemo(() => {
    if (!data) return [];
    return data.filter(
      (item: any) => item.status === FUNNEL_STATUSES.NEW_CLIENT,
    );
  }, [data]);

  const pendingItems = useMemo(() => {
    if (!data) return [];
    return data.filter(
      (item: any) => item.status === FUNNEL_STATUSES.IN_PROGRESS,
    );
  }, [data]);

  const documentItems = useMemo(() => {
    if (!data) return [];
    return data.filter(
      (item: any) => item.status === FUNNEL_STATUSES.DOCUMENT_PREPARATION,
    );
  }, [data]);
  const dealClosingItems = useMemo(() => {
    if (!data) return [];
    return data.filter(
      (item: any) => item.status === FUNNEL_STATUSES.DEAL_CLOSING,
    );
  }, [data]);

  return (
    <>
      <Box sx={{ display: "flex", gap: "1rem" }}>
        <Board
          title="Новые клиенты"
          handleAdd={
            isManagerProdaj
              ? () => {
                  setOpen(true);
                  setCurrentItem(null);
                }
              : undefined
          }
          handleClick={(item: any) => {
            setCurrentItem(item);
            setOpen(true);
          }}
          items={newItems}
          readonly={!isManagerProdaj}
        />
        <Board
          title="В обработке"
          items={pendingItems}
          handleClick={(item: any) => {
            setCurrentItem(item);
            setOpen(true);
          }}
          readonly={!isManagerProdaj}
        />
        <Board
          title="Подготовка документов"
          handleClick={(item: any) => {
            setCurrentItem(item);
            setOpen(true);
          }}
          items={documentItems}
          readonly={!isManagerProdaj}
        />
        <Board
          title="Закрытие сделки"
          items={dealClosingItems}
          handleClick={(item: any) => {
            setCurrentItem(item);
            setOpen(true);
          }}
          readonly={!isManagerProdaj}
        />
      </Box>

      <Modal data={currentItem} fetch={fetch} />
    </>
  );
}
