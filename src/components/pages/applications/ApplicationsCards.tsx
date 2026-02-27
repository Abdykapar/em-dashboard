/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import PrimaryButton from "@/components/elements/buttons/Buttons";
import ClipboardText from '@/components/icons/ClipboardText';
import Edit2Icon from "@/components/icons/Edit2Icon";
import { Box, IconButton, Stack } from '@mui/material';
import React, { useCallback, useState } from "react";
import ApplicationCreateModal from "./ApplicationCreateModal";
import useModalHook from "@/hooks/useModalHook";
import { APPLICATION_STATUSES } from "@/utils/contstants";
import { useAppSelector } from "@/store/hooks";
import { isAccountant, isManager, isProrab } from "@/store/slices/userSlice";
import ClipboardTick from "@/components/icons/ClipboardTick";
import ClipboardClose from "@/components/icons/ClipboardClose";
import SinglePageContext from "@/utils/context/SinglePageContext";
import ArrowRight2Icon from "@/components/icons/ArrowRight2Icon";
import ArrowLeft2Icon from "@/components/icons/ArrowLeft2Icon";
import ArchiveIcon from "@/components/icons/ArchiveIcon";
import useApplicationStatus from "@/hooks/service/useApplicationStatus";
import GreenCircleCheck from "@/components/icons/GreenCircleCheck";
import PrintIcon from "@/components/icons/PrintIcon";
import ApplicationsList from "./ApplicationsList";
import { useApplicationList } from "@/hooks/service/useApplicationList";
import ApplicationPrintItem from "./ApplicationPrintItem";
import printElement from "@/utils/printElement";
import { getMetaData } from "@/services/metadata.service";
import { Application } from "./ApplicationItem";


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
  const {
    fetch: fetchArchive,
    data: archived,
    currentPage: archivedPage,
    hasNext: archivedHasNext
  } = useApplicationList(false);
  const fetchArchived = useCallback(
    (params: any) => fetchArchive({ status: APPLICATION_STATUSES.ARCHIVED, ...params }),
    [fetchArchive]
  );
  return (
    <Stack spacing={2}>
      <AddApplication fetchPending={fetchPendingData} />
      <Box sx={{ display: "flex", gap: "1rem", height: "60vh", flexGrow: 1 }}>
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
        <ApplicationsList
          title="Архив"
          status={APPLICATION_STATUSES.ARCHIVED}
          Icon={<ArchiveIcon />}
          fetch={fetchArchived}
          currentPage={archivedPage}
          hasNext={archivedHasNext}
          data={archived}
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
  const {
    fetch: fetchArchive,
    data: archived,
    currentPage: archivedPage,
    hasNext: archivedHasNext
  } = useApplicationList(false);
  const fetchArchived = useCallback(
    (params: any) => fetchArchive({ status: APPLICATION_STATUSES.ARCHIVED, ...params }),
    [fetchArchive]
  );

  return (
    <Stack spacing={2}>
      <Box sx={{ display: "flex", gap: "1rem", height: "60vh", flexGrow: 1 }}>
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
        <ApplicationsList
          title="Архив"
          status={APPLICATION_STATUSES.ARCHIVED}
          Icon={<ArchiveIcon />}
          fetch={fetchArchived}
          currentPage={archivedPage}
          hasNext={archivedHasNext}
          data={archived}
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
