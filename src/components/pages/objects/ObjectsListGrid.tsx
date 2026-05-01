/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import React from "react";
import ObjectCard from "./ObjectCard";
import ShowImagesDialog from "./ShowImagesDialog";

export default function ObjectListGrid({
  Actions,
  data: apartments,
}: {
  Actions?: React.ComponentType<{ data?: any }>;
  data: any[];
}) {
  const [viewerImages, setViewerImages] = React.useState<string[]>([]);
  const [viewerIndex, setViewerIndex] = React.useState(0);

  const openImageViewer = (images: any[]) => {
    setViewerImages(images);
    setViewerIndex(0);
  };
  return (
    <Box
      sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}
    >
      {apartments?.map((a: any) => (
        <ObjectCard
          data={a}
          key={a.id}
          Actions={Actions ? <Actions data={a} /> : undefined}
          handleClick={() => openImageViewer(a?.apartment_layout?.images || [])}
        />
      ))}

      {viewerImages.length > 0 && (
        <ShowImagesDialog
          viewerImages={viewerImages}
          setViewerImages={setViewerImages}
          setViewerIndex={setViewerIndex}
          viewerIndex={viewerIndex}
        />
      )}
    </Box>
  );
}
