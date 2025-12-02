/* eslint-disable @typescript-eslint/no-explicit-any */
import { ProfileModalCard } from '@/components/elements/cards/ProfileCard';
import TransitionModal from '@/components/elements/TransitionModal';
import React from 'react';

export default function EmployeeInfoModal({
  openModal,
  setOpenModal,
  data
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
}) {
  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <ProfileModalCard data={data} close={() => setOpenModal(false)} />
    </TransitionModal>
  );
}
