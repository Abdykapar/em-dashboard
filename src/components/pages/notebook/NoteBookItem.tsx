/* eslint-disable @typescript-eslint/no-explicit-any */
import ConfirmModal from "@/components/elements/ConfirmModal";
import BaseText from "@/components/elements/Texts";
import TrashIcon from "@/components/icons/TrashIcon";
import { deleteNotepad } from "@/services/notepad.service";
import { Box, IconButton } from "@mui/material";
import React from "react";

export default function NoteBookItem({
  handleClick,
  view,
  item,
  refetch,
}: {
  handleClick?: () => void;
  view?: boolean;
  item?: any;
  refetch?: () => void;
}) {
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  function onDelete() {
    deleteNotepad(item.id).then(() => {
      refetch?.();
      setConfirmOpen(false);
    });
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "1rem",
        width: "272px",
        backgroundColor: "#FFF59A",
        height: "275px",
        color: "var(--mui-palette-textSecondary-main)",

        ...(view ? { maxHeight: "80vh", overflow: "auto" } : null)
      }}
    >
      <BaseText
        sxStyle={{
          lineHeight: "150%",
          display: "block",
          ...(view ? { height: "100%" } : { height: "200px", overflow: "auto" })
        }}
        props={{ onClick: handleClick }}
      >
        {item?.description}
      </BaseText>

      {!view && (
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <IconButton onClick={() => setConfirmOpen(true)}>
            <TrashIcon />
          </IconButton>

          <ConfirmModal
            open={confirmOpen}
            handleClose={() => setConfirmOpen(false)}
            handleConfirm={onDelete}
            question="Вы уверены?"
            description="Вы действительно хотите удалить эту заметку?"
          />
        </Box>
      )}
    </Box>
  );
}
