import { IconButton } from "@mui/material";
import React from "react";
import NotificationIcon from "../icons/NotificationIcon";

export default function Notification() {
  return (
    <IconButton className='notification__button'>
      <NotificationIcon />
    </IconButton>
  );
}
