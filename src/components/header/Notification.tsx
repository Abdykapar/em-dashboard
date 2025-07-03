"use client";

import { Backdrop, Box, Fade, IconButton, Modal, Stack } from "@mui/material";
import React, { useState } from "react";
import NotificationIcon, {
  NotificationIconV2,
} from "../icons/NotificationIcon";
import ContainerTitle from "../elements/ContainerTitle";
import TaskIcon from "../icons/TaskIcon";
import TrashIcon from "../icons/TrashIcon";
import BaseText, { BaseText2, BaseTextSmall } from "../elements/Texts";

function NotificationItem() {
  return (
    <Stack spacing={2} padding={"4px 8px"}>
      <BaseText sxStyle={{ color: "primary.main" }}>Название темы</BaseText>
      <Stack spacing={1}>
        <BaseText2>
          Lorem Ipsum has been the industry&#39;s standard dummy text ever since
          the 1500s
        </BaseText2>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <BaseTextSmall>10.02.2025</BaseTextSmall>
        </Box>
      </Stack>
    </Stack>
  );
}

function NotificationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box className='notification__content'>
          <Stack spacing={2}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                position: "sticky",
                top: "0px",
                backgroundColor: "background.paper",
                paddingTop: "8px",
              }}
            >
              <ContainerTitle
                base
                title='Уведомлении'
                Icon={<NotificationIconV2 />}
              />

              <Box sx={{ display: "flex" }}>
                <IconButton>
                  <TaskIcon />
                </IconButton>
                <IconButton>
                  <TrashIcon />
                </IconButton>
              </Box>
            </Box>
            <Stack spacing={2}>
              <NotificationItem />
              <NotificationItem />
              <NotificationItem />
              <NotificationItem />
              <NotificationItem />
              <NotificationItem />
            </Stack>
          </Stack>
        </Box>
      </Fade>
    </Modal>
  );
}

export default function Notification() {
  const [show, setShow] = useState(false);
  return (
    <Box className='notification'>
      <IconButton
        className='notification__button'
        onClick={() => setShow(true)}
      >
        <NotificationIcon />
      </IconButton>

      <NotificationModal open={show} onClose={() => setShow(false)} />
    </Box>
  );
}
