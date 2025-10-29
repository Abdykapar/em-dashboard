/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";

export default function useModalHook(Modal: React.ElementType) {
  const [open, setOpen] = useState(false);

  function ModalWrapper(props: any) {
    return <Modal openModal={open} setOpenModal={setOpen} {...props} />;
  }

  return {
    Modal: ModalWrapper,
    open,
    setOpen,
  };
}
