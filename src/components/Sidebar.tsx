import { IconButton } from "@mui/material";
import React from "react";
import ArrowLeft from "./icons/ArrowLeft";

export default function Sidebar() {
  return (
    <div className='em-sidebar'>
      <div className='em-sidebar__logo'>
        <div>EM16</div>
        <IconButton>
          <ArrowLeft />
        </IconButton>
      </div>
    </div>
  );
}
