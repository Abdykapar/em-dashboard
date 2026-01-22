import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import BaseText, { BaseTitle } from "./Texts";
import { Box } from "@mui/material";
import PrimaryButton from "./buttons/Buttons";

export default function ConfirmModal({
  description,
  question,
  open,
  handleClose,
  handleConfirm,
  isDeleting
}: {
  description: string;
  question: string;
  open: boolean;
  handleClose: () => void;
  handleConfirm?: () => void;
  isDeleting?: boolean;
}) {
  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
      >
        <Box sx={{ p: "1rem" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              mb: "1rem"
            }}
          >
            <BaseTitle>{question}</BaseTitle>
            <BaseText>{description}</BaseText>
          </Box>
          <DialogActions>
            <Button onClick={handleClose}>Отменить</Button>
            <PrimaryButton
              label='Удалить'
              loading={isDeleting}
              color='error'
              onClick={handleConfirm}
              autoFocus
            ></PrimaryButton>
          </DialogActions>
        </Box>
      </Dialog>
    </React.Fragment>
  );
}
