/* eslint-disable @typescript-eslint/no-explicit-any */
import { Avatar, AvatarGroup, Box } from "@mui/material";
import React from "react";
import BaseText from "./Texts";

export default function ParticipantsAvatar({ users }: any) {
  return (
    <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <AvatarGroup spacing="medium">
        {users.map((u: any) => (
          <Avatar key={u.id} sx={{ width: 24, height: 24 }} src={u?.profile_picture?.file} />
        ))}
      </AvatarGroup>

      <BaseText>{users?.length ?? 0} участников</BaseText>
    </Box>
  );
}
