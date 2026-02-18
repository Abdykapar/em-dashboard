import React from "react";
import TransitionModal from "./TransitionModal";
import { Box, IconButton } from "@mui/material";
import CloseSquare from "../icons/CloseSquare";

export default function ViewImage({
  link,
  open,
  onClose
}: {
  link: string;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <TransitionModal
      open={open}
      onClose={onClose}
      customStyle={{
        top: 0,
        left: 0,
        transform: "none",
        width: "100vw",
        height: "100vh",
        maxWidth: "100vw",
        maxHeight: "100vh",
        minWidth: 0,
        borderRadius: 0,
        boxShadow: "none",
        bgcolor: "transparent",
        p: 0
      }}
    >
      <IconButton sx={{ position: "absolute", top: "10px", right: "10px" }} onClick={onClose}>
        <CloseSquare color="var(--mui-palette-grey-300)" />
      </IconButton>
      <Box
        sx={{
          backgroundImage: `url(${link})`,
          width: "100vw",
          height: "100vh",
          backgroundSize: "contain",
          display: "flex",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundColor: "rgba(0, 0, 0, 0.8)"
        }}
      />
    </TransitionModal>
  );
}
