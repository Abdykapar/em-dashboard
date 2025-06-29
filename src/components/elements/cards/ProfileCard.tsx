import { Box, Stack } from "@mui/material";
import React from "react";
import BaseText, { BaseText2 } from "../BaseText";

export default function ProfileCard() {
  return (
    <div className='profile-card'>
      <Box sx={{ display: "flex", gap: "1rem" }}>
        <img
          className='profile-card__avatar'
          src='https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg='
        />
        <Stack spacing={1}>
          <BaseText2>ФИО:</BaseText2>
          <BaseText>Анна Де Армас</BaseText>
        </Stack>
      </Box>
    </div>
  );
}
