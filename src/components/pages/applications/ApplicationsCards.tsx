/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import PrimaryButton from '@/components/elements/buttons/Buttons';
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
import React, { ReactNode, useContext, useMemo, useState } from "react";
import ApplicationCreateModal from "./ApplicationCreateModal";
import useModalHook from "@/hooks/useModalHook";
import { useApplicationList } from "@/hooks/service/useApplicationList";
import { APPLICATION_STATUSES } from "@/utils/contstants";
import { useAppSelector } from "@/store/hooks";
import { isAccountant, isManager } from "@/store/slices/userSlice";
import { FormatNumberWithSpaces } from "@/utils/helpers";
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
import ShareIcon from "@/components/icons/ShareIcon";

interface Application {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  created: string;
}

function ApplicationItem({ item, Actions }: { item: Application; Actions?: any }) {
  const formatDate = useMemo(() => moment(item.created, "YYYY-MM-DD").format("DD.MM.YYYY"), [item.created]);
  const [open, setOpen] = useState(false);

  return (
    <Stack spacing={2} sx={{ padding: "16px", backgroundColor: "grey.200", borderRadius: "8px" }}>
      <BaseTitle>{item.name}</BaseTitle>
      <BaseText>{item.description}</BaseText>

      <BaseTitle sxStyle={{ color: "green.main" }}>Сумма: {FormatNumberWithSpaces(item.price)} сом</BaseTitle>
      <UserAvatar title='Мирлан Русланов' />

      {open ? (
        <BaseTextAreaForm
          label=''
          inputProps={{ style: { backgroundColor: "var(--mui-palette-background-paper)" } }}
        />
      ) : null}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Actions item={item} setOpen={setOpen} />
        </Box>

        <BaseTextSmall>{formatDate}</BaseTextSmall>
      </Box>
    </Stack>
  );
}

function ApplicationCard({
  title,
  Icon,
  subtitle,
  search,
  data,
  Actions
}: {
  title: string;
  Icon: ReactNode;
  subtitle: string;
  search?: boolean;
  data: Application[];
  Actions?: any;
}) {
  return (
    <CardLayout>
      <Stack spacing={2} sx={{ height: "100%" }}>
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
            <InputForm Icon={SearchIcon} fullWidth placeholder='Поиск документа' />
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
            <ApplicationItem key={d.id} item={d} Actions={Actions} />
          ))}
        </Stack>
      </Stack>
    </CardLayout>
  );
}

function AddApplication() {
  const { setOpen, Modal } = useModalHook(ApplicationCreateModal);
  return (
    <>
      <Box sx={{ display: "flex" }}>
        <PrimaryButton onClick={() => setOpen(true)} label='Новая заявка' />
      </Box>
      <Modal />
    </>
  );
}

function ManagerActions({ item }: { item: Application }) {
  const { setOpen, Modal } = useModalHook(ApplicationCreateModal);
  return (
    <>
      <IconButton onClick={() => setOpen(true)}>
        <Edit2Icon />
      </IconButton>

      <Modal data={item} />
    </>
  );
}

function SuperuserActions({
  item,
  setOpen,
  type
}: {
  item: Application;
  setOpen: (v: boolean) => void;
  type: string;
}) {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};

  const { handleStatus, isLoading } = useApplicationStatus(item, value?.fetchApplication);

  switch (type) {
    case "pending":
      return (
        <>
          <IconButton disabled={isLoading} onClick={() => handleStatus(APPLICATION_STATUSES.APPROVED)}>
            <ClipboardTick />
          </IconButton>
          <IconButton onClick={() => setOpen(true)}>
            <Edit2Icon />
          </IconButton>
          <IconButton disabled={isLoading} onClick={() => handleStatus(APPLICATION_STATUSES.REJECTED)}>
            <ClipboardClose />
          </IconButton>
        </>
      );
    case "approved":
      return (
        <>
          <IconButton onClick={() => setOpen(true)}>
            <Edit2Icon />
          </IconButton>
          <IconButton disabled={isLoading} onClick={() => handleStatus(APPLICATION_STATUSES.PENDING)}>
            <ArrowRight2Icon />
          </IconButton>
        </>
      );
    case "rejected":
      return (
        <>
          <IconButton onClick={() => setOpen(true)}>
            <Edit2Icon />
          </IconButton>
          <IconButton disabled={isLoading} onClick={() => handleStatus(APPLICATION_STATUSES.PENDING)}>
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
  type
}: {
  item: Application;
  setOpen: (v: boolean) => void;
  type: string;
}) {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};

  const { handleStatus, handleArchive, isLoading } = useApplicationStatus(item, value?.fetchApplication);

  switch (type) {
    case "approved":
      return (
        <>
          <IconButton disabled={isLoading} onClick={handleArchive}>
            <GreenCircleCheck />
          </IconButton>
          <IconButton>
            <PrintIcon />
          </IconButton>
          <IconButton>
            <ShareIcon />
          </IconButton>
        </>
      );
    case "archived":
      return (
        <>
          <IconButton disabled={isLoading} onClick={() => handleStatus(APPLICATION_STATUSES.APPROVED)}>
            <ArrowLeft2Icon />
          </IconButton>
          <IconButton>
            <PrintIcon />
          </IconButton>
          <IconButton>
            <ShareIcon />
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

function ManagerCards() {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};
  const data = useMemo(() => value?.data ?? {}, [value?.data]);
  const pending = useMemo(() => data?.filter((i: any) => i.status === APPLICATION_STATUSES.PENDING), [data]);
  const approved = useMemo(
    () => data?.filter((i: any) => i.status === APPLICATION_STATUSES.APPROVED),
    [data]
  );
  const rejected = useMemo(
    () => data?.filter((i: any) => i.status === APPLICATION_STATUSES.REJECTED),
    [data]
  );
  return (
    <Stack spacing={2}>
      <AddApplication />
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", height: "60vh" }}>
        <ApplicationCard
          data={pending}
          title='В ожидании'
          subtitle={`${pending.length} док`}
          Icon={<ClipboardText />}
          Actions={ManagerActions}
        />
        <ApplicationCard
          title='Утвержден'
          subtitle={`${approved.length} док`}
          data={approved}
          Icon={<ClipboardTick />}
        />
        <ApplicationCard
          title='Отклонен'
          subtitle={`${rejected.length} док`}
          data={rejected}
          Icon={<ClipboardClose />}
          Actions={ManagerActions}
        />
      </Box>
    </Stack>
  );
}

function SuperuserCards() {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};
  const data = useMemo(() => value?.data ?? {}, [value?.data]);
  const pending = useMemo(() => data?.filter((i: any) => i.status === APPLICATION_STATUSES.PENDING), [data]);
  const approved = useMemo(
    () => data?.filter((i: any) => i.status === APPLICATION_STATUSES.APPROVED),
    [data]
  );
  const rejected = useMemo(
    () => data?.filter((i: any) => i.status === APPLICATION_STATUSES.REJECTED),
    [data]
  );
  return (
    <Stack spacing={2}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", height: "60vh" }}>
        <ApplicationCard
          title='Утвержденные заявки'
          subtitle={`${approved.length} док`}
          data={approved}
          Icon={<ClipboardTick />}
          Actions={(props: any) => <SuperuserActions {...props} type='approved' />}
        />
        <ApplicationCard
          data={pending}
          title='Новые заявки'
          subtitle={`${pending.length} док`}
          Icon={<ClipboardText />}
          Actions={(props: any) => <SuperuserActions {...props} type='pending' />}
        />
        <ApplicationCard
          title='Отклонен'
          subtitle={`${rejected.length} док`}
          data={rejected}
          Icon={<ClipboardClose />}
          Actions={(props: any) => <SuperuserActions {...props} type='rejected' />}
        />
      </Box>
    </Stack>
  );
}

function AccountantCards() {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};
  const data = useMemo(() => value?.data ?? {}, [value?.data]);
  const archived = useMemo(
    () => data?.filter((i: any) => i.status === APPLICATION_STATUSES.ARCHIVED),
    [data]
  );
  const approved = useMemo(
    () => data?.filter((i: any) => i.status === APPLICATION_STATUSES.APPROVED),
    [data]
  );
  return (
    <Stack spacing={2}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", height: "60vh" }}>
        <ApplicationCard
          title='Утвержденные заявки'
          subtitle={`${approved.length} док`}
          data={approved}
          Icon={<ClipboardTick />}
          Actions={(props: any) => <AccountantActions {...props} type='approved' />}
        />
        <ApplicationCard
          data={archived}
          title='Архив'
          subtitle={`${archived.length} док`}
          Icon={<ArchiveIcon />}
          Actions={(props: any) => <AccountantActions {...props} type='archived' />}
        />
      </Box>
    </Stack>
  );
}

export default function ApplicationsCards() {
  const { data, fetch } = useApplicationList();
  const isManagerProdaj = useAppSelector(isManager);
  const accountantUser = useAppSelector(isAccountant);
  const user = useAppSelector((state) => state.user.currentUser);
  const [value, setValue] = useState<any>(null);

  return (
    <SinglePageContext.Provider
      value={{
        value: {
          ...value,
          data,
          fetchApplications: fetch
        },
        setValue
      }}
    >
      <Box>{isManagerProdaj ? <ManagerCards /> : null}</Box>
      {user?.is_owner ? <SuperuserCards /> : null}
      {accountantUser ? <AccountantCards /> : null}
    </SinglePageContext.Provider>
  );
}
