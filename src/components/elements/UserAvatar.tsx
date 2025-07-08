import { Avatar, Box } from "@mui/material";
import React from "react";
import BaseText, { BaseText2 } from "./Texts";

export default function UserAvatar({
  link = "https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg=",
  title,
}: {
  link?: string;
  title: string;
}) {
  return (
    <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Avatar sx={{ width: 16, height: 16 }} alt={title} src={link} />

      <BaseText2>{title}</BaseText2>
    </Box>
  );
}

export function UserAvatarMedium({
  link = "https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg=",
  title,
}: {
  link?: string;
  title: string;
}) {
  return (
    <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <Avatar sx={{ width: 40, height: 40 }} alt={title} src={link} />

      <BaseText>{title}</BaseText>
    </Box>
  );
}
