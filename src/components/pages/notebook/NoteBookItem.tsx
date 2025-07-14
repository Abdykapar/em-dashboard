import BaseText from "@/components/elements/Texts";
import TrashIcon from "@/components/icons/TrashIcon";
import { Box, IconButton } from "@mui/material";
import React from "react";

export default function NoteBookItem({
  handleClick,
  view,
}: {
  handleClick?: () => void;
  view?: boolean;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "1rem",
        width: "272px",
        backgroundColor: "#FFF59A",

        ...(view
          ? { maxHeight: "80vh", overflow: "auto" }
          : { height: "275x" }),
      }}
    >
      <BaseText
        sxStyle={{
          lineHeight: "150%",
          display: "block",
          ...(view
            ? { height: "100%" }
            : { height: "200px", overflow: "auto" }),
        }}
        props={{ onClick: handleClick }}
      >
        Contrary to popular belief, Lorem Ipsum is not simply random text. It
        has roots in a piece of classical Latin literature from 45 BC, making it
        over 2000 years old. Richard McClintock, a Latin professor at
        Hampden-Sydney College in Virginia
      </BaseText>

      {!view && (
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <IconButton>
            <TrashIcon />
          </IconButton>
        </Box>
      )}
    </Box>
  );
}
