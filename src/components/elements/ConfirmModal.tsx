import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import BaseText, { BaseTitle } from "./Texts";
import { Box } from "@mui/material";

export default function ConfirmModal({
  description,
  question,
  open,
  handleClose,
  handleConfirm,
}: {
  description: string;
  question: string;
  open: boolean;
  handleClose: () => void;
  handleConfirm?: () => void;
}) {
  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <Box sx={{ p: "1rem" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              mb: "1rem",
            }}
          >
            <BaseTitle>{question}</BaseTitle>
            <BaseText>{description}</BaseText>
          </Box>
          <DialogActions>
            <Button onClick={handleClose}>Отменить</Button>
            <Button color="error" onClick={handleConfirm} autoFocus>
              Удалить
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </React.Fragment>
  );
}
