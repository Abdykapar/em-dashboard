import React from "react";
import TransitionModal from "./TransitionModal";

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
    <TransitionModal open={open} onClose={onClose}>
      <img src={link} style={{ width: "90%", objectFit: "contain" }} alt="" />
    </TransitionModal>
  );
}
