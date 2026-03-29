import React from "react";
import TransitionModal from "./TransitionModal";
import { Box, IconButton } from "@mui/material";
import { X } from "lucide-react";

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
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          width: "100%",
          height: "100px",
          backgroundColor: "rgba(0, 0, 0, .5)",
          position: "absolute",
          alignItems: "center",
          paddingRight: "10px"
        }}
      >
        <IconButton sx={{ width: "40px", height: "40px" }} onClick={onClose}>
          <X color="#fff" />
        </IconButton>
      </Box>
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
