/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import PrimaryButton, { TextButton, WhiteButton } from "@/components/elements/buttons/Buttons";
import ContainerTitle from '@/components/elements/ContainerTitle';
import FormikForm from '@/components/elements/forms/FormikForm';
import InputForm from '@/components/elements/forms/InputForm';
import BaseText, { BaseText2, BaseTextSmall, BaseTitle } from '@/components/elements/Texts';
import UserAvatar from '@/components/elements/UserAvatar';
import ClipboardText from '@/components/icons/ClipboardText';
import Edit2Icon from '@/components/icons/Edit2Icon';
import SearchIcon from '@/components/icons/SearchIcon';
import CardLayout from '@/components/layouts/CardLayout';
import { Box, IconButton, Stack } from '@mui/material';
import React, { ReactNode, useCallback, useMemo, useState } from "react";
import ApplicationCreateModal, { FilePreview } from "./ApplicationCreateModal";
import useModalHook from "@/hooks/useModalHook";
import { APPLICATION_STATUSES } from "@/utils/contstants";
import { useAppSelector } from "@/store/hooks";
import { isAccountant, isManager, isProrab } from "@/store/slices/userSlice";
import { FormatNumberWithSpaces, JoinStrings } from "@/utils/helpers";
import ClipboardTick from "@/components/icons/ClipboardTick";
import ClipboardClose from "@/components/icons/ClipboardClose";
import moment from "moment";
import SinglePageContext from "@/utils/context/SinglePageContext";
import ArrowRight2Icon from "@/components/icons/ArrowRight2Icon";
import BaseTextAreaForm from "@/components/elements/forms/BaseTextAreaForm";
import ArrowLeft2Icon from "@/components/icons/ArrowLeft2Icon";
import ArchiveIcon from "@/components/icons/ArchiveIcon";
import useApplicationStatus from "@/hooks/service/useApplicationStatus";
import GreenCircleCheck from "@/components/icons/GreenCircleCheck";
import PrintIcon from "@/components/icons/PrintIcon";
import ApplicationsList from "./ApplicationsList";
import { useApplicationList } from "@/hooks/service/useApplicationList";
import { deleteStaffRequest, updateStaffRequest } from "@/services/staff-request.service";
import { enqueueSnackbar } from "notistack";
import handleApiError from "@/utils/handleApiError";
import TrashIcon from "@/components/icons/TrashIcon";
import ConfirmModal from "@/components/elements/ConfirmModal";
import ApplicationPrintItem from "./ApplicationPrintItem";
import printElement from "@/utils/printElement";
import { getMetaData } from "@/services/metadata.service";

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

export function ApplicationItem({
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

export function ApplicationCard({
  title,
  Icon,
  subtitle,
  search,
  data,
  Actions,
  loadMore,
  hasNext,
  setData
}: {
  title: string;
  Icon: ReactNode;
  subtitle: string;
  search?: boolean;
  data: any;
  Actions?: any;
  loadMore?: () => void;
  hasNext?: boolean;
  setData?: (d: any) => void;
}) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <ContainerTitle title={title} Icon={Icon} base />
          <BaseText2>{subtitle}</BaseText2>
        </Box>

        {search && (
          <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
            <InputForm Icon={SearchIcon} fullWidth placeholder="Поиск документа" />
          </FormikForm>
        )}

        <Stack
          spacing={2}
          sx={{
            flex: 1,
            minHeight: 0,
            overflow: "auto",
            pr: "10px",
            // Firefox
            scrollbarWidth: "thin",
            scrollbarColor: `grey.200 grey.100`,
            // Webkit (Chrome, Edge, Safari)
            "&::-webkit-scrollbar": {
              width: "8px"
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "grey.100",
              borderRadius: 1
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "grey.200",
              borderRadius: 1
            }
          }}
        >
          {data?.map((d: Application) => (
            <ApplicationItem setData={setData} key={d.id} item={d} Actions={Actions} />
          ))}
        </Stack>

        {hasNext ? (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <WhiteButton onClick={loadMore} label="Загрузить ещё" />
          </Box>
        ) : null}
      </Stack>
    </CardLayout>
  );
}

function AddApplication({ fetchPending }: { fetchPending: () => void }) {
  const { setOpen, Modal } = useModalHook(ApplicationCreateModal);
  return (
    <>
      <Box sx={{ display: "flex" }}>
        <PrimaryButton onClick={() => setOpen(true)} label='Новая заявка' />
      </Box>
      <Modal fetchPending={fetchPending} />
    </>
  );
}

function ManagerActions({
  item,
  setPendingData,
  fetchPending
}: {
  item: Application;
  setPendingData: any;
  fetchPending: () => void;
}) {
  const { setOpen, Modal } = useModalHook(ApplicationCreateModal);

  return (
    <>
      <IconButton onClick={() => setOpen(true)}>
        <Edit2Icon />
      </IconButton>

      <Modal data={item} setPendingData={setPendingData} fetchPending={fetchPending} />
    </>
  );
}

function ProrabActions({
  item,
  setOpen,
  saveComment,
  open,
  type,
  setPendingData,
  setRejectedData,
  setAwaitingData
}: {
  item: Application;
  setOpen: (v: boolean) => void;
  type: string;
  setPendingData: any;
  setRejectedData: any;
  setAwaitingData?: any;
  open: boolean;
  saveComment: any;
}) {
  const { handleStatus, isLoading, handleAwaiting } = useApplicationStatus(
    item,
    () => {},
    setPendingData,
    setRejectedData,
    () => {},
    setAwaitingData
  );

  const [loading, setLoading] = useState(false);

  const handleAwaitingApproval = useCallback(() => {
    try {
      setLoading(true);
      handleAwaiting();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [handleAwaiting]);

  const handleSaveComment = useCallback(async () => {
    try {
      setLoading(true);
      const data = await saveComment();
      setPendingData((s: any) => s.map((d: any) => (d.id === data.id ? { ...data, images: d.images } : d)));
      setOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [saveComment, setPendingData, setOpen]);

  const handleAwaitingComment = useCallback(async () => {
    try {
      setLoading(true);
      const data = await saveComment();
      setAwaitingData((s: any) => s.map((d: any) => (d.id === data.id ? { ...data, images: d.images } : d)));
      setOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [saveComment, setAwaitingData, setOpen]);

  const handleRejectedComment = useCallback(async () => {
    try {
      setLoading(true);
      const data = await saveComment();
      setRejectedData((s: any) => s.map((d: any) => (d.id === data.id ? { ...data, images: d.images } : d)));
      setOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [saveComment, setOpen, setRejectedData]);

  const CommentSection = ({ handleSave }: { handleSave: any }) => {
    return (
      <>
        {open ? (
          <IconButton loading={loading} onClick={handleSave}>
            <GreenCircleCheck />
          </IconButton>
        ) : (
          <IconButton onClick={() => setOpen(true)}>
            <Edit2Icon />
          </IconButton>
        )}
      </>
    );
  };

  switch (type) {
    case "pending":
      return (
        <>
          <IconButton loading={isLoading} disabled={isLoading} onClick={handleAwaitingApproval}>
            <ClipboardTick />
          </IconButton>
          <CommentSection handleSave={handleSaveComment} />
          <IconButton
            loading={isLoading}
            disabled={isLoading}
            onClick={() => handleStatus(APPLICATION_STATUSES.REJECTED)}
          >
            <ClipboardClose />
          </IconButton>
        </>
      );
    case "awaiting_approval":
      return (
        <>
          <CommentSection handleSave={handleAwaitingComment} />
          <IconButton
            loading={isLoading}
            disabled={isLoading}
            onClick={() => handleStatus(APPLICATION_STATUSES.PENDING)}
          >
            <ArrowRight2Icon />
          </IconButton>
        </>
      );
    case "rejected":
      return (
        <>
          <CommentSection handleSave={handleRejectedComment} />
          <IconButton
            loading={isLoading}
            disabled={isLoading}
            onClick={() => handleStatus(APPLICATION_STATUSES.PENDING)}
          >
            <ArrowLeft2Icon />
          </IconButton>
        </>
      );
  }
}

function SuperuserActions({
  item,
  setOpen,
  saveComment,
  open,
  type,
  setApprovedData,
  setPendingData,
  setRejectedData
}: {
  item: Application;
  setOpen: (v: boolean) => void;
  type: string;
  setApprovedData: any;
  setPendingData: any;
  setRejectedData: any;
  open: boolean;
  saveComment: any;
}) {
  const { handleStatus, isLoading } = useApplicationStatus(
    item,
    setApprovedData,
    setPendingData,
    setRejectedData
  );

  const [loading, setLoading] = useState(false);

  const handleSaveComment = useCallback(async () => {
    try {
      setLoading(true);
      const data = await saveComment();
      setPendingData((s: any) => s.map((d: any) => (d.id === data.id ? { ...data, images: d.images } : d)));
      setOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [saveComment, setPendingData, setOpen]);

  const handleApprovedComment = useCallback(async () => {
    try {
      setLoading(true);
      const data = await saveComment();
      setApprovedData((s: any) => s.map((d: any) => (d.id === data.id ? { ...data, images: d.images } : d)));
      setOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [saveComment, setApprovedData, setOpen]);

  const handleRejectedComment = useCallback(async () => {
    try {
      setLoading(true);
      const data = await saveComment();
      setRejectedData((s: any) => s.map((d: any) => (d.id === data.id ? { ...data, images: d.images } : d)));
      setOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [saveComment, setOpen, setRejectedData]);

  const CommentSection = ({ handleSave }: { handleSave: any }) => {
    return (
      <>
        {open ? (
          <IconButton loading={loading} onClick={handleSave}>
            <GreenCircleCheck />
          </IconButton>
        ) : (
          <IconButton onClick={() => setOpen(true)}>
            <Edit2Icon />
          </IconButton>
        )}
      </>
    );
  };

  switch (type) {
    case "pending":
      return (
        <>
          <IconButton
            loading={isLoading}
            disabled={isLoading}
            onClick={() => handleStatus(APPLICATION_STATUSES.APPROVED)}
          >
            <ClipboardTick />
          </IconButton>
          <CommentSection handleSave={handleSaveComment} />
          <IconButton
            loading={isLoading}
            disabled={isLoading}
            onClick={() => handleStatus(APPLICATION_STATUSES.REJECTED)}
          >
            <ClipboardClose />
          </IconButton>
        </>
      );
    case "approved":
      return (
        <>
          <CommentSection handleSave={handleApprovedComment} />
          <IconButton
            loading={isLoading}
            disabled={isLoading}
            onClick={() => handleStatus(APPLICATION_STATUSES.PENDING)}
          >
            <ArrowRight2Icon />
          </IconButton>
        </>
      );
    case "rejected":
      return (
        <>
          <CommentSection handleSave={handleRejectedComment} />
          <IconButton
            loading={isLoading}
            disabled={isLoading}
            onClick={() => handleStatus(APPLICATION_STATUSES.PENDING)}
          >
            <ArrowLeft2Icon />
          </IconButton>
        </>
      );
  }

  return (
    <>
      <IconButton disabled={isLoading} onClick={() => handleStatus(APPLICATION_STATUSES.APPROVED)}>
        <ClipboardTick />
      </IconButton>
      <IconButton onClick={() => setOpen(true)}>
        <Edit2Icon />
      </IconButton>
      <IconButton onClick={() => handleStatus(APPLICATION_STATUSES.REJECTED)}>
        <ClipboardClose />
      </IconButton>
    </>
  );
}

function AccountantActions({
  item,
  setOpen,
  type,
  setApprovedData,
  setArchivedData
}: {
  item: Application;
  setOpen: (v: boolean) => void;
  type: string;
  fetchData: () => void;
  setApprovedData: (data: any) => void;
  setArchivedData: (data: any) => void;
}) {
  const [loading, setLoading] = useState(false);
  const { handleStatus, handleArchive, isLoading } = useApplicationStatus(
    item,
    setApprovedData,
    null,
    null,
    setArchivedData
  );

const handlePrint = useCallback(async () => {
  setLoading(true);
  const meta = await getMetaData();
  printElement(<ApplicationPrintItem data={item} printImage={meta?.signature?.file} />);
  setLoading(false);
}, [item]);
  switch (type) {
    case "approved":
      return (
        <>
          <IconButton disabled={isLoading} onClick={handleArchive}>
            <GreenCircleCheck />
          </IconButton>
          <IconButton loading={loading} onClick={handlePrint}>
            <PrintIcon />
          </IconButton>
          {/* <IconButton>
            <ShareIcon />
          </IconButton> */}
        </>
      );
    case "archived":
      return (
        <>
          {/* <IconButton disabled={isLoading} onClick={() => handleStatus(APPLICATION_STATUSES.APPROVED)}>
            <ArrowLeft2Icon />
          </IconButton> */}
          <IconButton onClick={handlePrint}>
            <PrintIcon />
          </IconButton>
          {/* <IconButton>
            <ShareIcon />
          </IconButton> */}
        </>
      );
  }

  return (
    <>
      <IconButton disabled={isLoading} onClick={() => handleStatus(APPLICATION_STATUSES.APPROVED)}>
        <ClipboardTick />
      </IconButton>
      <IconButton onClick={() => setOpen(true)}>
        <Edit2Icon />
      </IconButton>
      <IconButton onClick={() => handleStatus(APPLICATION_STATUSES.REJECTED)}>
        <ClipboardClose />
      </IconButton>
    </>
  );
}

function ManagerCards() {
  const { fetch, data, currentPage, hasNext } = useApplicationList(false);
  const {
    fetch: fetchPending,
    data: pending,
    currentPage: pendingPage,
    hasNext: pendingHasNext,
    setData: setPendingData
  } = useApplicationList(false);
  const {
    fetch: fetchRejected,
    data: rejected,
    currentPage: rejectedPage,
    hasNext: rejectedHasNext,
    setData: setRejectedData
  } = useApplicationList(false);

  const fetchApproved = useCallback(
    (params: any) => fetch({ status: APPLICATION_STATUSES.APPROVED, ...params }),
    [fetch]
  );
  const fetchPendingData = useCallback(
    (params?: any) => fetchPending({ status: APPLICATION_STATUSES.PENDING, ...params }),
    [fetchPending]
  );
  const fetchRejectedData = useCallback(
    (params: any) => fetchRejected({ status: APPLICATION_STATUSES.REJECTED, ...params }),
    [fetchRejected]
  );
  return (
    <Stack spacing={2}>
      <AddApplication fetchPending={fetchPendingData} />
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", height: "60vh" }}>
        <ApplicationsList
          status={APPLICATION_STATUSES.PENDING}
          title="В ожидании"
          Icon={<ClipboardText />}
          Actions={(props: any) => (
            <ManagerActions
              fetchPending={fetchPendingData}
              {...props}
              type="approved"
              setPendingData={setPendingData}
            />
          )}
          fetch={fetchPendingData}
          currentPage={pendingPage}
          hasNext={pendingHasNext}
          data={pending}
          setData={setPendingData}
        />
        <ApplicationsList
          fetch={fetchApproved}
          currentPage={currentPage}
          hasNext={hasNext}
          data={data}
          status={APPLICATION_STATUSES.APPROVED}
          title="Утвержден"
          Icon={<ClipboardTick />}
        />
        <ApplicationsList
          status={APPLICATION_STATUSES.REJECTED}
          title="Отклонен"
          Icon={<ClipboardClose />}
          fetch={fetchRejectedData}
          currentPage={rejectedPage}
          hasNext={rejectedHasNext}
          data={rejected}
          setData={setRejectedData}
        />
      </Box>
    </Stack>
  );
}

function ProrabCards() {
  const { fetch, data, currentPage, hasNext, setData } = useApplicationList(false);
  const {
    fetch: fetchPending,
    data: pending,
    currentPage: pendingPage,
    hasNext: pendingHasNext,
    setData: setPendingData
  } = useApplicationList(false);
  const {
    fetch: fetchRejected,
    data: rejected,
    currentPage: rejectedPage,
    hasNext: rejectedHasNext,
    setData: setRejectedData
  } = useApplicationList(false);

  const fetchAwaitingApproval = useCallback(
    (params: any) => fetch({ status: APPLICATION_STATUSES.AWAITING_FOR_APPROVAL, ...params }),
    [fetch]
  );
  const fetchPendingData = useCallback(
    (params: any) => fetchPending({ status: APPLICATION_STATUSES.PENDING, ...params }),
    [fetchPending]
  );
  const fetchRejectedData = useCallback(
    (params: any) => fetchRejected({ status: APPLICATION_STATUSES.REJECTED, ...params }),
    [fetchRejected]
  );

  return (
    <Stack spacing={2}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", height: "60vh" }}>
        <ApplicationsList
          title="Утвержденные заявки"
          status={APPLICATION_STATUSES.AWAITING_FOR_APPROVAL}
          Icon={<ClipboardTick />}
          Actions={(props: any) => (
            <ProrabActions
              {...props}
              type="awaiting_approval"
              setAwaitingData={setData}
              setPendingData={setPendingData}
              setRejectedData={setRejectedData}
            />
          )}
          fetch={fetchAwaitingApproval}
          currentPage={currentPage}
          hasNext={hasNext}
          data={data}
        />
        <ApplicationsList
          title="Новые заявки"
          status={APPLICATION_STATUSES.PENDING}
          Icon={<ClipboardText />}
          Actions={(props: any) => (
            <ProrabActions
              {...props}
              type="pending"
              setRejectedData={setRejectedData}
              setPendingData={setPendingData}
              setAwaitingData={setData}
            />
          )}
          fetch={fetchPendingData}
          currentPage={pendingPage}
          hasNext={pendingHasNext}
          data={pending}
        />
        <ApplicationsList
          title="Отклонен"
          status={APPLICATION_STATUSES.REJECTED}
          Icon={<ClipboardClose />}
          Actions={(props: any) => (
            <ProrabActions
              {...props}
              type="rejected"
              setAwaitingData={setData}
              setPendingData={setPendingData}
              setRejectedData={setRejectedData}
            />
          )}
          fetch={fetchRejectedData}
          currentPage={rejectedPage}
          hasNext={rejectedHasNext}
          data={rejected}
        />
      </Box>
    </Stack>
  );
}
function SuperuserCards() {
  const { fetch, data, currentPage, hasNext, setData } = useApplicationList(false);
  const {
    fetch: _fetchPending,
    data: pending,
    currentPage: pendingPage,
    hasNext: pendingHasNext,
    setData: setPending
  } = useApplicationList(false);
  const {
    fetch: fetchRejected,
    data: rejected,
    currentPage: rejectedPage,
    hasNext: rejectedHasNext,
    setData: setRejectedData
  } = useApplicationList(false);

  const fetchApproved = useCallback(
    (params: any) => fetch({ status: APPLICATION_STATUSES.APPROVED, ...params }),
    [fetch]
  );
  const fetchPending = useCallback(
    (params: any) => _fetchPending({ status: APPLICATION_STATUSES.PENDING, ...params }),
    [_fetchPending]
  );
  const fetchRejectedData = useCallback(
    (params: any) => fetchRejected({ status: APPLICATION_STATUSES.REJECTED, ...params }),
    [fetchRejected]
  );

  return (
    <Stack spacing={2}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", height: "60vh" }}>
        <ApplicationsList
          title="Утвержденные заявки"
          status={APPLICATION_STATUSES.APPROVED}
          Icon={<ClipboardTick />}
          Actions={(props: any) => (
            <SuperuserActions
              {...props}
              type="approved"
              setApprovedData={setData}
              setPendingData={setPending}
              setRejectedData={setRejectedData}
            />
          )}
          fetch={fetchApproved}
          currentPage={currentPage}
          hasNext={hasNext}
          data={data}
        />
        <ApplicationsList
          title="В ожидании"
          status={APPLICATION_STATUSES.AWAITING_FOR_APPROVAL}
          Icon={<ClipboardText />}
          Actions={(props: any) => (
            <SuperuserActions
              {...props}
              type="pending"
              setApprovedData={setData}
              setPendingData={setPending}
              setRejectedData={setRejectedData}
            />
          )}
          fetch={fetchPending}
          currentPage={pendingPage}
          hasNext={pendingHasNext}
          data={pending}
          setData={setPending}
        />
        <ApplicationsList
          title="Отклонен"
          status={APPLICATION_STATUSES.REJECTED}
          Icon={<ClipboardClose />}
          Actions={(props: any) => (
            <SuperuserActions
              {...props}
              type="rejected"
              setApprovedData={setData}
              setPendingData={setPending}
              setRejectedData={setRejectedData}
            />
          )}
          fetch={fetchRejectedData}
          currentPage={rejectedPage}
          hasNext={rejectedHasNext}
          data={rejected}
          setData={setRejectedData}
        />
      </Box>
    </Stack>
  );
}

function AccountantCards() {
  const { fetch, data, currentPage, hasNext, setData } = useApplicationList(false);
  const fetchApproved = useCallback(
    (params: any) => fetch({ status: APPLICATION_STATUSES.APPROVED, ...params }),
    [fetch]
  );
  const {
    fetch: fetchArchive,
    data: archived,
    currentPage: archivedPage,
    hasNext: archivedHasNext,
    setData: setArchivedData
  } = useApplicationList(false);
  const fetchArchived = useCallback(
    (params: any) => fetchArchive({ status: APPLICATION_STATUSES.ARCHIVED, ...params }),
    [fetchArchive]
  );
  return (
    <Stack spacing={2}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", height: "60vh" }}>
        <ApplicationsList
          title="Утвержденные заявки"
          status={APPLICATION_STATUSES.APPROVED}
          Icon={<ClipboardTick />}
          Actions={(props: any) => (
            <AccountantActions
              {...props}
              type="approved"
              setApprovedData={setData}
              setArchivedData={setArchivedData}
            />
          )}
          fetch={fetchApproved}
          currentPage={currentPage}
          hasNext={hasNext}
          data={data}
        />
        <ApplicationsList
          title="Архив"
          status={APPLICATION_STATUSES.ARCHIVED}
          Icon={<ArchiveIcon />}
          Actions={(props: any) => <AccountantActions {...props} type="archived" />}
          fetch={fetchArchived}
          currentPage={archivedPage}
          hasNext={archivedHasNext}
          data={archived}
        />
      </Box>
    </Stack>
  );
}

export default function ApplicationsCards() {
  const isManagerProdaj = useAppSelector(isManager);
  const isProrabUser = useAppSelector(isProrab);
  const accountantUser = useAppSelector(isAccountant);
  const user = useAppSelector((state) => state.user.currentUser);
  const [value, setValue] = useState<any>(null);

  return (
    <SinglePageContext.Provider
      value={{
        value,
        setValue
      }}
    >
      <Box>{isManagerProdaj ? <ManagerCards /> : null}</Box>
      {user?.is_owner ? <SuperuserCards /> : null}
      {accountantUser ? <AccountantCards /> : null}
      {isProrabUser ? <ProrabCards /> : null}
    </SinglePageContext.Provider>
  );
}
