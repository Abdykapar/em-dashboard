import BaseTextAreaForm from "@/components/elements/forms/BaseTextAreaForm";
import BaseText, { BaseTextSmall, BaseTitle } from "@/components/elements/Texts";
import UserAvatar from "@/components/elements/UserAvatar";
import { deleteStaffRequest, updateStaffRequest } from "@/services/staff-request.service";
import { APPLICATION_STATUSES } from "@/utils/contstants";
import handleApiError from "@/utils/handleApiError";
import { FormatNumberWithSpaces, JoinStrings } from "@/utils/helpers";
import { Box, IconButton, Stack } from "@mui/material";
import moment from "moment";
import { enqueueSnackbar } from "notistack";
import { useCallback, useMemo, useState } from "react";
import { FilePreview } from "./ApplicationCreateModal";
import { TextButton } from "@/components/elements/buttons/Buttons";
import TrashIcon from "@/components/icons/TrashIcon";
import ConfirmModal from "@/components/elements/ConfirmModal";

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Application {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  created: string;
  comment: string;
  requested_by: any;
  logs: any[];
  status: string;
  images: any[];
}

function CommentArea({ comment }: { comment: string }) {
  return (
    <Box sx={{ p: "0.5rem", backgroundColor: "var(--mui-palette-background-paper)", borderRadius: "8px" }}>
      <BaseText>{comment}</BaseText>
    </Box>
  );
}

function Users({ users }: { users: any[] }) {
  return (
    <Stack spacing={1}>
      {users.map((user) => (
        <Box key={user.name} sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <UserAvatar title={user.name} />
          {!!user?.role ? <BaseText>{`(${user?.role})`}</BaseText> : null}
        </Box>
      ))}
    </Stack>
  );
}

export default function ApplicationItem({
  item,
  Actions,
  handleClick,
  setData
}: {
  item: Application;
  Actions?: any;
  handleClick?: () => void;
  setData?: (params: any) => void;
}) {
  const formatDate = useMemo(() => moment(item.created, "YYYY-MM-DD").format("DD.MM.YYYY"), [item.created]);
  const [open, setOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [comment, setComment] = useState(item.comment ?? "");

  const users = useMemo(() => {
    const userName = JoinStrings([item?.requested_by?.first_name, item?.requested_by?.last_name]);
    const arr = [{ name: userName, role: item?.requested_by?.role }];
    const prorab = item?.logs?.findLast((l: any) => l.action === "awaiting_approval");
    if (
      prorab &&
      [APPLICATION_STATUSES.AWAITING_FOR_APPROVAL, APPLICATION_STATUSES.APPROVED].includes(item.status)
    ) {
      arr.push({
        name: JoinStrings([prorab?.user_name, prorab?.user_last_name]),
        role: prorab?.user_role?.name
      });
    }
    return arr;
  }, [
    item?.logs,
    item?.requested_by?.first_name,
    item?.requested_by?.last_name,
    item?.requested_by?.role,
    item?.status
  ]);

  const images = useMemo(() => {
    return item.images ? (showAll ? item.images : item.images.slice(0, 1)) : [];
  }, [item?.images, showAll]);

  const saveComment = useCallback(() => {
    return updateStaffRequest({ comment }, item?.id)
      .then((res) => {
        enqueueSnackbar("Заявка успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
        return res;
      })
      .catch((err) => {
        handleApiError(err);
      });
  }, [comment, item.id]);

  const onDelete = useCallback(async () => {
    try {
      if (item && item.id) await deleteStaffRequest(item.id);
      enqueueSnackbar("Заявка успешно удалено", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setData?.((prev: any) => prev.filter((i: any) => i.id !== item.id));
    } catch (err) {
      console.log(err);
    }
  }, [item, setData]);

  return (
    <Stack
      onClick={handleClick}
      spacing={2}
      sx={{
        padding: "16px",
        backgroundColor: "grey.200",
        borderRadius: "8px",
        ...(!!handleClick ? { cursor: "pointer" } : null)
      }}
    >
      <BaseTitle>{item.name}</BaseTitle>
      <BaseText>{item.description}</BaseText>
      {open ? (
        <BaseTextAreaForm
          label=""
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          inputProps={{ style: { backgroundColor: "var(--mui-palette-background-paper)" } }}
        />
      ) : comment ? (
        <CommentArea comment={comment} />
      ) : null}
      <BaseText>{item.quantity} штук</BaseText>
      <BaseTitle sxStyle={{ color: "green.main" }}>Сумма: {FormatNumberWithSpaces(item.price)} сом</BaseTitle>
      <Users users={users} />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: showAll ? "wrap" : "nowrap",
          gap: "1rem",
          p: "0.7rem"
        }}
      >
        {images.map((image: any) => (
          <FilePreview key={image.id} link={image.file} />
        ))}
        {item.images?.length > 1 ? (
          <>
            {showAll ? (
              <TextButton
                onClick={() => setShowAll(false)}
                label={`Скрыть ${item.images?.length - 1 || 0}`}
              />
            ) : (
              <TextButton
                onClick={() => setShowAll(true)}
                label={`Показать все ${item.images?.length || 0}`}
              />
            )}
          </>
        ) : null}
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        {Actions ? (
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Actions item={item} setOpen={setOpen} open={open} saveComment={saveComment} />
          </Box>
        ) : null}

        <BaseTextSmall>{formatDate}</BaseTextSmall>

        {[APPLICATION_STATUSES.PENDING, APPLICATION_STATUSES.REJECTED].includes(item.status) ? (
          <IconButton onClick={() => setConfirm(true)}>
            <TrashIcon />
          </IconButton>
        ) : null}
      </Box>

      <ConfirmModal
        open={confirm}
        handleClose={() => setConfirm(false)}
        handleConfirm={onDelete}
        question="Вы уверены?"
        description="Вы действительно хотите удалить эту заявку?"
      />
    </Stack>
  );
}
