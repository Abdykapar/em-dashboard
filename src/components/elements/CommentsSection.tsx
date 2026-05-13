import { Box, IconButton, Stack } from "@mui/material";
import React from "react";
import BaseText from "./Texts";
import BaseInputForm from "./forms/BaseInputForm";
import SendIcon from "../icons/SendIcon";
import { useSalesFunnelsCommentsList } from "@/hooks/service/useSalesFunnelsCommentsList";
import { createSalesFunnelComment } from "@/services/sales-funnels.service";
import { formatDate } from "@/utils/helpers";

function CommentItem({ date, comment }: { date: string; comment: string }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        gap: "1rem",
      }}
    >
      <BaseText sxStyle={{ pt: "4px", minWidth: "100px" }}>
        {formatDate(date)}
      </BaseText>

      <Box
        sx={{
          backgroundColor: "background.paper",
          padding: "4px 8px",
          borderRadius: "8px",
        }}
      >
        <BaseText>{comment}</BaseText>
      </Box>
    </Box>
  );
}

export default function CommentsSection({
  label,
  id,
  disabled = false,
}: {
  label: string;
  id: string;
  disabled?: boolean;
}) {
  const [commentValue, setCommentValue] = React.useState("");
  const { data, fetch } = useSalesFunnelsCommentsList(id);

  const comments = data?.toReversed() ?? [];

  const handleComment = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCommentValue(e.target.value);
  };

  const handleCommentKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;

    e.preventDefault();
    e.stopPropagation();

    handleCommentSubmit();
  };

  const handleCommentSubmit = async () => {
    const nextComment = commentValue.trim();
    if (!nextComment) return;

    try {
      await createSalesFunnelComment({ comment: nextComment }, id);

      setCommentValue("");
      fetch();
    } catch (error) {
      console.error("Failed to submit comment:", error);
    }
  };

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
          sx={{ maxHeight: "160px", overflow: "auto", padding: "8px" }}
        >
          {comments.map((i) => (
            <CommentItem key={i?.id} comment={i.comment} date={i.created} />
          ))}
          {disabled ? null : (
            <Box sx={{ display: "flex", gap: "0.5rem" }}>
              <BaseInputForm
                inputProps={{
                  style: {
                    backgroundColor: "var(--mui-palette-background-paper)",
                  },
                  onKeyDown: handleCommentKeyDown,
                }}
                fullWidth
                placeholder="Напишите что комментарии"
                handleChange={handleComment}
                value={commentValue}
              />
              <IconButton onClick={handleCommentSubmit}>
                <SendIcon />
              </IconButton>
            </Box>
          )}
        </Stack>
      </Box>
    </Stack>
  );
}
