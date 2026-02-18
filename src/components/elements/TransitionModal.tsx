import * as React from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  minWidth: 400,
  maxWidth: "90%",
  maxHeight: "90%",
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "8px",
  outline: "none",
  overflow: "auto"
};

export default function TransitionModal({
  open = false,
  onClose,
  children,
  customStyle,
}: {
  open?: boolean;
  onClose?: () => void;
  children?: React.ReactNode;
  customStyle?: object;
}) {
  return (
    <Modal
      aria-labelledby="transition-modal-title"
      aria-describedby="transition-modal-description"
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
      style={{ backdropFilter: "blur(1px)" }}
    >
      <Fade in={open}>
        <Box sx={{ ...style, ...customStyle }}>{children}</Box>
      </Fade>
    </Modal>
  );
}
