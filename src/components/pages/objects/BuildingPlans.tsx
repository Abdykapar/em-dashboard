/* eslint-disable @typescript-eslint/no-explicit-any */
import { WhiteIconButton } from "@/components/elements/buttons/Buttons";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import Edit2Icon from "@/components/icons/Edit2Icon";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useState } from "react";
import BuildingPlanModal from "./BuildingPlanModal";
import { useApartmentOptionsList } from "@/hooks/service/useApartmentOptionsList";
import ConfirmModal from "@/components/elements/ConfirmModal";
import { deleteApartmentLayout } from "@/services/apartment.service";
import handleApiError from "@/utils/handleApiError";

export default function BuildingPlans({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<any>(null);
  const { data, fetch } = useApartmentOptionsList();
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);
  const handleEdit = (d: any) => {
    setCurrent(d);
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
    setCurrent(null);
  };

  const handleDelete = (d: any) => {
    setCurrent(d);
    setConfirmOpen(true);
  };
  const onDelete = async () => {
    try {
      setDeleting(true);
      if (current?.id) {
        await deleteApartmentLayout(current.id);
        setConfirmOpen(false);
        setCurrent(null);
        fetch();
      }
    } catch (err) {
      handleApiError(err);
    } finally {
      setDeleting(false);
    }
  };
  return (
    <Stack spacing={2}>
      <WhiteIconButton
        onClick={() => {
          setOpen(true);
          setCurrent(null);
        }}
        sx={{ width: "100%", height: "48px" }}
      >
        <PlusIcon />
      </WhiteIconButton>

      <Box
        sx={{
          display: "grid",
          alignItems: "center",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem"
        }}
      >
        {data?.map((d) => (
          <Box
            key={d.id}
            sx={{
              background: "var(--mui-palette-background-paper)",
              borderRadius: "8px",
              padding: "8px 16px",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              width: "100%"
            }}
          >
            {d.images && d.images?.length > 0 ? (
              <img alt="" style={{ objectFit: "contain" }} width={56} height={56} src={d.images[0]?.file} />
            ) : (
              <Box
                sx={{
                  width: "56px",
                  height: "56px",
                  backgroundColor: "var(--mui-palette-grey-300)",
                  borderRadius: "4px"
                }}
              ></Box>
            )}

            <Stack spacing={1} sx={{ mt: "5px" }}>
              <BaseText2>Наименование:</BaseText2>
              <BaseText>{d.name}</BaseText>
            </Stack>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexGrow: 1,
                justifyContent: "flex-end"
              }}
            >
              <IconButton onClick={() => handleDelete(d)}>
                <TrashIcon />
              </IconButton>
              <IconButton onClick={() => handleEdit(d)}>
                <Edit2Icon />
              </IconButton>
            </Box>
          </Box>
        ))}
      </Box>

      {open ? (
        <BuildingPlanModal fetch={fetch} openModal={open} onClose={onClose} data={current} id={id} />
      ) : null}

      <ConfirmModal
        open={confirmOpen}
        handleClose={() => {
          setConfirmOpen(false);
          setCurrent(null);
        }}
        isDeleting={deleting}
        handleConfirm={onDelete}
        question="Вы уверены?"
        description="Вы действительно хотите удалить?"
      />
    </Stack>
  );
}
