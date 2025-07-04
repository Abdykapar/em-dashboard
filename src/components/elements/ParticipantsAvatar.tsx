import { Avatar, AvatarGroup, Box } from "@mui/material";
import React from "react";
import BaseText from "./Texts";

export default function ParticipantsAvatar() {
  return (
    <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <AvatarGroup spacing='medium'>
        <Avatar
          sx={{ width: 24, height: 24 }}
          alt='Remy Sharp'
          src='https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg='
        />
        <Avatar
          sx={{ width: 24, height: 24 }}
          alt='Remy Sharp'
          src='https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg='
        />
        <Avatar
          sx={{ width: 24, height: 24 }}
          alt='Remy Sharp'
          src='https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg='
        />
      </AvatarGroup>

      <BaseText>13 участников</BaseText>
    </Box>
  );
}
