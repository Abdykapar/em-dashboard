/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { IconButton, Stack } from "@mui/material";
import React, { useCallback, useContext, useMemo, useState } from "react";
import ObjectMenu from "./ObjectMenu";
import ObjectFilterCard from "./ObjectFilterCard";
import ObjectListControl from "./ObjectListControl";
import TrashIcon from "@/components/icons/TrashIcon";
import CopyIcon from "@/components/icons/CopyIcon";
import Edit2Icon from "@/components/icons/Edit2Icon";
import ObjectsPage from "./ObjectsPage";
import useModalHook from "@/hooks/useModalHook";
import ApartmentCreateModal from "./ApartmentCreateModal";
import { deleteApartment } from "@/services/apartment.service";
import { enqueueSnackbar } from "notistack";
import SinglePageContext from "@/utils/context/SinglePageContext";
import ConfirmModal from "@/components/elements/ConfirmModal";
import SimplePopover from '@/components/elements/SimplePopover';
import DotsIcon from '@/components/icons/DotsIcon';
import { TextButton } from '@/components/elements/buttons/Buttons';

function DotsButton(props: React.PropsWithChildren) {
  return (
    <IconButton {...props}>
      <DotsIcon />
    </IconButton>
  );
}

function Content() {
  return (
    <>
      <Stack
        sx={{
          backgroundColor: 'background.paper',
          borderRadius: '8px',
          padding: '5px 0'
        }}
      >
        <TextButton label='Продано' />
      </Stack>
    </>
  );
}

const Actions = ({ data }: { data?: any }) => {
  const [copy, setCopy] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { setOpen: setOpenApartment, Modal: ApartmentModal } = useModalHook(ApartmentCreateModal);
  const { setOpen, Modal, open } = useModalHook(ConfirmModal);
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};

  const _data = useMemo(() => (copy ? copy : data), [data, copy]);

  const handleEdit = useCallback(() => {
    setOpenApartment(true);
  }, []);

  const handleCopy = useCallback(() => {
    setCopy({ ...data, id: null });
    setOpenApartment(true);
  }, [data, setOpenApartment]);

  const handleDelete = useCallback(() => {
    setIsDeleting(true);
    deleteApartment(data.id)
      .then(() => {
        enqueueSnackbar("Квартира успешно удалено", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
        value?.fetchApartments(value?.apartmentParams);
      })
      .catch((err) =>
        enqueueSnackbar(err, {
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        })
      )
      .finally(() => setIsDeleting(false));
  }, [data.id, value]);

  return (
    <>
      <SimplePopover Component={DotsButton} Content={Content} />
      <IconButton onClick={handleCopy}>
        <CopyIcon />
      </IconButton>
      <IconButton onClick={handleEdit}>
        <Edit2Icon />
      </IconButton>
      <IconButton onClick={() => setOpen(true)}>
        <TrashIcon />
      </IconButton>

      <ApartmentModal data={_data} />
      <Modal
        handleConfirm={handleDelete}
        question='Вы уверены, что хотите удалить?'
        handleClose={() => setOpen(false)}
        open={open}
        isDeleting={isDeleting}
      />
    </>
  );
};

export default function ObjectsCrud() {
  return (
    <ObjectsPage>
      <Stack spacing={2}>
        <ObjectMenu />
        <ObjectFilterCard />
        <ObjectListControl Actions={(params) => <Actions {...params} />} />
      </Stack>
    </ObjectsPage>
  );
}
