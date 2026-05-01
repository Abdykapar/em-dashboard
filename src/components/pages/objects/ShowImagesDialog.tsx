/* eslint-disable @typescript-eslint/no-explicit-any */

import { Box, Dialog, IconButton } from "@mui/material";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import React from "react";

export default function ShowImagesDialog({
  viewerImages,
  viewerIndex,
  setViewerImages,
  setViewerIndex,
  close,
}: any) {
  const closeImageViewer = React.useCallback(() => {
    setViewerImages([]);
    setViewerIndex(0);
    close();
  }, []);

  const showPrevImage = React.useCallback(() => {
    setViewerIndex((index: number) =>
      index === 0 ? viewerImages.length - 1 : index - 1,
    );
  }, [viewerImages.length]);

  const showNextImage = React.useCallback(() => {
    setViewerIndex((index: number) =>
      index === viewerImages.length - 1 ? 0 : index + 1,
    );
  }, [viewerImages.length]);
  return (
    <Dialog
      fullScreen
      open={viewerImages.length > 0}
      onClose={closeImageViewer}
    >
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#000",
          p: 3,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <IconButton
          aria-label="close"
          onClick={closeImageViewer}
          sx={{
            color: "#fff",
            position: "fixed",
            right: 16,
            top: 16,
            zIndex: 1,
          }}
        >
          <X size={24} />
        </IconButton>
        {viewerImages.length > 1 && (
          <IconButton
            aria-label="previous image"
            onClick={showPrevImage}
            sx={{
              color: "#fff",
              position: "fixed",
              left: 16,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 1,
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.2)",
              },
            }}
          >
            <ChevronLeft size={36} />
          </IconButton>
        )}
        <Box
          component="img"
          alt=""
          src={viewerImages[viewerIndex]?.file}
          sx={{
            maxWidth: "100%",
            maxHeight: "calc(100vh - 48px)",
            objectFit: "contain",
          }}
        />
        {viewerImages.length > 1 && (
          <IconButton
            aria-label="next image"
            onClick={showNextImage}
            sx={{
              color: "#fff",
              position: "fixed",
              right: 16,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 1,
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.2)",
              },
            }}
          >
            <ChevronRight size={36} />
          </IconButton>
        )}
      </Box>
    </Dialog>
  );
}
