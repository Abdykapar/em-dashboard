import { Box, Stack } from "@mui/material";
import React from "react";
import BaseText, { BaseText2 } from "./Texts";

const comments = [
  {
    date: "02.08.2025 14:45",
    comment: "Срочные дела вышли, не смог приехать",
  },
  {
    date: "02.08.2025 14:45",
    comment: "На прошлой неделе уехал в Ик, приедет в четверг",
  },
];

function CommentItem({ date, comment }: { date: string; comment: string }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        gap: "1rem",
      }}
    >
      <BaseText2 sxStyle={{ pt: "4px", minWidth: "100px" }}>{date}</BaseText2>

      <Box
        sx={{
          backgroundColor: "background.paper",
          padding: "4px 8px",
          borderRadius: "8px",
        }}
      >
        <BaseText2>{comment}</BaseText2>
      </Box>
    </Box>
  );
}

export default function CommentsSection({ label }: { label: string }) {
  return (
    <Stack spacing={1}>
      <BaseText>{label}</BaseText>

      <Box
        sx={{
          backgroundColor: "secondary.main",
          borderRadius: "8px",
        }}
      >
        <Stack
          spacing={1}
          sx={{ maxHeight: "120px", overflow: "auto", padding: "8px" }}
        >
          {comments.map((i) => (
            <CommentItem key={i.comment} comment={i.comment} date={i.date} />
          ))}
        </Stack>
      </Box>
    </Stack>
  );
}
