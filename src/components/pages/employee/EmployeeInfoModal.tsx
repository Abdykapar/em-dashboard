import { ProfileModalCard } from "@/components/elements/cards/ProfileCard";
import TransitionModal from "@/components/elements/TransitionModal";
import React from "react";

export default function EmployeeInfoModal({
  openModal,
  setOpenModal,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
}) {
  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <ProfileModalCard close={() => setOpenModal(false)} />
    </TransitionModal>
  );
}
