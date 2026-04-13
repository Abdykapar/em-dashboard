/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import CardLayout from "../../layouts/CardLayout";
import { Box, IconButton, Stack, styled } from "@mui/material";
import { PDFDocument as PDFLibDocument } from "pdf-lib";
import DocumentText from "../../icons/DocumentText";
import BaseText, { BaseText2 } from "../Texts";
import FrameIcon from "../../icons/FrameIcon";
import PrintIcon from "../../icons/PrintIcon";
import ExportIcon from "../../icons/ExportIcon";
import ArrowLeft from "../../icons/ArrowLeft";
import ArrowRight from "../../icons/ArrowRight";
import ZoomInIcon from "../../icons/ZoomInIcon";
import ZoomOutIcon from "../../icons/ZoomOutIcon";
import PrimaryButton, { GreenButton } from "../buttons/Buttons";
import {
  createDocument,
  deleteDocument,
  downloadDocument,
} from "@/services/document.service";
import { enqueueSnackbar } from "notistack";

type PdfJsLib = {
  GlobalWorkerOptions: {
    workerSrc: string;
  };
  getDocument: (source: { data: ArrayBuffer }) => {
    promise: Promise<PDFDocument>;
  };
};

interface PageImage {
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
}

interface PDFDocument {
  numPages: number;
  getPage: (pageNum: number) => Promise<PDFPage>;
}

interface PDFPage {
  getViewport: (params: { scale: number }) => PDFViewport;
  render: (...args: any[]) => any;
}

interface PDFViewport {
  width: number;
  height: number;
}

interface SignatureType {
  id: number;
  dataURL: string;
  mimeType?: string;
  x: number;
  y: number;
  page: number;
  width: number;
  height: number;
  isDragging?: boolean;
  isResizing?: boolean;
}

type PlacementMode = "signature" | "stamp" | null;
type PreparedAsset = { dataURL: string; mimeType: string };
type CachedPdfEntry = {
  file: File;
  pdf: PDFDocument;
  totalPages: number;
  pageImages: PageImage[];
};

const pdfDocumentCache = new Map<string, CachedPdfEntry>();

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

function ViewerHeader({
  handleFiles,
  name,
  downloadSignedPDF,
}: {
  handleFiles: (event: React.ChangeEvent<HTMLInputElement>) => void;
  name: string | undefined;
  downloadSignedPDF: () => void;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "grey.400",
        padding: "8px 1rem",
        borderRadius: "8px 8px 0 0",
        color: "text3.main",
      }}
    >
      <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <DocumentText color="var(--mui-palette-whiteGrey-main)" />
        <BaseText>{name || "No file selected"}</BaseText>
      </Box>

      <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <IconButton onClick={downloadSignedPDF}>
          <FrameIcon width="24px" height="24px" />
        </IconButton>
        {/* <IconButton>
          <PrintIcon />
        </IconButton> */}
        <IconButton component="label" role={undefined}>
          <ExportIcon />
          <VisuallyHiddenInput
            type="file"
            accept=".pdf"
            onChange={handleFiles}
          />
        </IconButton>
      </Box>
    </Box>
  );
}

interface PdfViewProps {
  signatures: SignatureType[];
  pdfFile: File | null;
  currentPage: number;
  pageImages: PageImage[];
  isSignatureMode: boolean;
  setSignatures: (signatures: SignatureType[]) => void;
  placementMode: PlacementMode;
  signatureImageUrl: string;
  stampImageUrl: string;
  signatureMimeType: string;
  stampMimeType: string;
  finishPlacement: () => void;
  zoom: number;
}

function PdfView({
  signatures,
  pdfFile,
  currentPage,
  pageImages,
  isSignatureMode,
  setSignatures,
  placementMode,
  signatureImageUrl,
  stampImageUrl,
  signatureMimeType,
  stampMimeType,
  finishPlacement,
  zoom,
}: PdfViewProps) {
  const [draggedSignature, setDraggedSignature] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizingSignature, setResizingSignature] = useState<number | null>(
    null,
  );
  const [resizeHandle, setResizeHandle] = useState<string>("");
  const [resizeStartData, setResizeStartData] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
    mouseX: number;
    mouseY: number;
  } | null>(null);

  const handlePageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (
      !isSignatureMode ||
      !placementMode ||
      draggedSignature !== null ||
      resizingSignature !== null
    )
      return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / zoom;
    const y = (event.clientY - rect.top) / zoom;

    const isStamp = placementMode === "stamp";
    const imageUrl = isStamp ? stampImageUrl : signatureImageUrl;
    const mimeType = isStamp ? stampMimeType : signatureMimeType;
    if (!imageUrl) {
      alert(
        isStamp
          ? "Set stamp image URL first."
          : "Set signature image URL first.",
      );
      finishPlacement();
      return;
    }

    const newAsset: SignatureType = {
      id: Date.now(),
      dataURL: imageUrl,
      mimeType,
      x,
      y,
      page: currentPage,
      width: isStamp ? 120 : 200,
      height: isStamp ? 120 : 100,
    };

    setSignatures([...signatures, newAsset]);
    finishPlacement();
  };

  const handleSignatureMouseDown = (
    event: React.MouseEvent<HTMLDivElement>,
    signatureId: number,
  ) => {
    event.stopPropagation();

    const signature = signatures.find((sig) => sig.id === signatureId);
    if (!signature) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;

    setDraggedSignature(signatureId);
    setDragOffset({ x: offsetX, y: offsetY });

    // Mark signature as being dragged
    setSignatures(
      signatures.map((sig) =>
        sig.id === signatureId ? { ...sig, isDragging: true } : sig,
      ),
    );
  };

  const handleResizeMouseDown = (
    event: React.MouseEvent<HTMLDivElement>,
    signatureId: number,
    handle: string,
  ) => {
    event.stopPropagation();

    const signature = signatures.find((sig) => sig.id === signatureId);
    if (!signature) return;

    setResizingSignature(signatureId);
    setResizeHandle(handle);
    setResizeStartData({
      x: signature.x,
      y: signature.y,
      width: signature.width,
      height: signature.height,
      mouseX: event.clientX,
      mouseY: event.clientY,
    });

    // Mark signature as being resized
    setSignatures(
      signatures.map((sig) =>
        sig.id === signatureId ? { ...sig, isResizing: true } : sig,
      ),
    );
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (draggedSignature !== null) {
      // Handle dragging
      const rect = event.currentTarget.getBoundingClientRect();
      const newX = (event.clientX - rect.left - dragOffset.x) / zoom;
      const newY = (event.clientY - rect.top - dragOffset.y) / zoom;

      setSignatures(
        signatures.map((sig) =>
          sig.id === draggedSignature
            ? { ...sig, x: Math.max(0, newX), y: Math.max(0, newY) }
            : sig,
        ),
      );
    } else if (resizingSignature !== null && resizeStartData) {
      // Handle resizing
      const deltaX = (event.clientX - resizeStartData.mouseX) / zoom;
      const deltaY = (event.clientY - resizeStartData.mouseY) / zoom;

      let newX = resizeStartData.x;
      let newY = resizeStartData.y;
      let newWidth = resizeStartData.width;
      let newHeight = resizeStartData.height;

      // Minimum dimensions
      const minWidth = 50;
      const minHeight = 25;

      switch (resizeHandle) {
        case "se": // Southeast corner
          newWidth = Math.max(minWidth, resizeStartData.width + deltaX);
          newHeight = Math.max(minHeight, resizeStartData.height + deltaY);
          break;
        case "sw": // Southwest corner
          newWidth = Math.max(minWidth, resizeStartData.width - deltaX);
          newHeight = Math.max(minHeight, resizeStartData.height + deltaY);
          newX = resizeStartData.x + (resizeStartData.width - newWidth);
          break;
        case "ne": // Northeast corner
          newWidth = Math.max(minWidth, resizeStartData.width + deltaX);
          newHeight = Math.max(minHeight, resizeStartData.height - deltaY);
          newY = resizeStartData.y + (resizeStartData.height - newHeight);
          break;
        case "nw": // Northwest corner
          newWidth = Math.max(minWidth, resizeStartData.width - deltaX);
          newHeight = Math.max(minHeight, resizeStartData.height - deltaY);
          newX = resizeStartData.x + (resizeStartData.width - newWidth);
          newY = resizeStartData.y + (resizeStartData.height - newHeight);
          break;
      }

      // Ensure signature doesn't go outside bounds
      newX = Math.max(0, newX);
      newY = Math.max(0, newY);

      setSignatures(
        signatures.map((sig) =>
          sig.id === resizingSignature
            ? { ...sig, x: newX, y: newY, width: newWidth, height: newHeight }
            : sig,
        ),
      );
    }
  };

  const handleMouseUp = () => {
    if (draggedSignature !== null) {
      // Remove dragging state
      setSignatures(
        signatures.map((sig) =>
          sig.id === draggedSignature ? { ...sig, isDragging: false } : sig,
        ),
      );

      setDraggedSignature(null);
      setDragOffset({ x: 0, y: 0 });
    }

    if (resizingSignature !== null) {
      // Remove resizing state
      setSignatures(
        signatures.map((sig) =>
          sig.id === resizingSignature ? { ...sig, isResizing: false } : sig,
        ),
      );

      setResizingSignature(null);
      setResizeHandle("");
      setResizeStartData(null);
    }
  };

  const removeSignature = (id: number) => {
    setSignatures(signatures.filter((sig) => sig.id !== id));
  };

  const currentPageImage = pageImages.find(
    (img) => img.pageNumber === currentPage,
  );
  const currentPageSignatures = signatures.filter(
    (sig) => sig.page === currentPage,
  );

  if (!currentPageImage) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <BaseText>
          {pdfFile ? "Загрузка страницы..." : "Выберите документ для просмотра"}
        </BaseText>
      </Box>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
        height: "60vh", // Fixed height for the viewer
        overflow: "auto", // Enable scrolling
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        backgroundColor: "#f9fafb",
      }}
    >
      <div
        style={{
          padding: "20px",
          minWidth: "fit-content",
          minHeight: "fit-content",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            position: "relative",
            border: "2px solid #d1d5db",
            display: "inline-block",
            backgroundColor: "white",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            cursor: isSignatureMode ? "crosshair" : "default",
          }}
          onClick={handlePageClick}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <img
            src={currentPageImage.dataUrl}
            alt={`Page ${currentPage}`}
            style={{
              display: "block",
              width: (currentPageImage.width / 2) * zoom,
              height: (currentPageImage.height / 2) * zoom,
            }}
          />

          {/* Signature Overlay */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              pointerEvents: "none",
            }}
          >
            {currentPageSignatures.map((signature) => (
              <div
                key={signature.id}
                className="signature-container"
                style={{
                  position: "absolute",
                  left: signature.x * zoom,
                  top: signature.y * zoom,
                  width: signature.width * zoom,
                  height: signature.height * zoom,
                  pointerEvents: "auto",
                  cursor: signature.isDragging
                    ? "grabbing"
                    : signature.isResizing
                      ? "default"
                      : "grab",
                  zIndex:
                    signature.isDragging || signature.isResizing ? 1000 : 1,
                  opacity:
                    signature.isDragging || signature.isResizing ? 0.8 : 1,
                  transform:
                    signature.isDragging || signature.isResizing
                      ? "scale(1.02)"
                      : "scale(1)",
                  transition:
                    signature.isDragging || signature.isResizing
                      ? "none"
                      : "transform 0.2s ease",
                }}
                onMouseDown={(e) => handleSignatureMouseDown(e, signature.id)}
                onMouseEnter={(e) => {
                  if (!signature.isDragging && !signature.isResizing) {
                    const button =
                      e.currentTarget.querySelector(".delete-button");
                    const hint = e.currentTarget.querySelector(".drag-hint");
                    const handles =
                      e.currentTarget.querySelectorAll(".resize-handle");
                    if (button) (button as HTMLElement).style.opacity = "1";
                    if (hint) (hint as HTMLElement).style.opacity = "1";
                    handles.forEach(
                      (handle) => ((handle as HTMLElement).style.opacity = "1"),
                    );
                  }
                }}
                onMouseLeave={(e) => {
                  if (!signature.isDragging && !signature.isResizing) {
                    const button =
                      e.currentTarget.querySelector(".delete-button");
                    const hint = e.currentTarget.querySelector(".drag-hint");
                    const handles =
                      e.currentTarget.querySelectorAll(".resize-handle");
                    if (button) (button as HTMLElement).style.opacity = "0";
                    if (hint) (hint as HTMLElement).style.opacity = "0";
                    handles.forEach(
                      (handle) => ((handle as HTMLElement).style.opacity = "0"),
                    );
                  }
                }}
              >
                <img
                  src={signature.dataURL}
                  alt="Signature"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
                    pointerEvents: "none",
                  }}
                  draggable={false}
                />

                {/* Delete button - size stays consistent */}
                {!signature.isDragging && !signature.isResizing && (
                  <button
                    className="delete-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeSignature(signature.id);
                    }}
                    style={{
                      position: "absolute",
                      top: `${-8 / zoom}px`,
                      right: `${-8 / zoom}px`,
                      backgroundColor: "#ef4444",
                      color: "white",
                      borderRadius: "50%",
                      width: `${24 / zoom}px`,
                      height: `${24 / zoom}px`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: "0",
                      transition: "opacity 0.2s",
                      fontSize: `${12 / zoom}px`,
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    ✕
                  </button>
                )}

                {/* Resize handles - size stays consistent */}
                {!signature.isDragging && !signature.isResizing && (
                  <>
                    {/* Southeast handle */}
                    <div
                      className="resize-handle"
                      style={{
                        position: "absolute",
                        bottom: `${-4 / zoom}px`,
                        right: `${-4 / zoom}px`,
                        width: `${12 / zoom}px`,
                        height: `${12 / zoom}px`,
                        backgroundColor: "#2563eb",
                        border: `${2 / zoom}px solid white`,
                        borderRadius: "50%",
                        cursor: "se-resize",
                        opacity: "0",
                        transition: "opacity 0.2s",
                      }}
                      onMouseDown={(e) =>
                        handleResizeMouseDown(e, signature.id, "se")
                      }
                    />

                    {/* Southwest handle */}
                    <div
                      className="resize-handle"
                      style={{
                        position: "absolute",
                        bottom: `${-4 / zoom}px`,
                        left: `${-4 / zoom}px`,
                        width: `${12 / zoom}px`,
                        height: `${12 / zoom}px`,
                        backgroundColor: "#2563eb",
                        border: `${2 / zoom}px solid white`,
                        borderRadius: "50%",
                        cursor: "sw-resize",
                        opacity: "0",
                        transition: "opacity 0.2s",
                      }}
                      onMouseDown={(e) =>
                        handleResizeMouseDown(e, signature.id, "sw")
                      }
                    />

                    {/* Northeast handle */}
                    <div
                      className="resize-handle"
                      style={{
                        position: "absolute",
                        top: `${-4 / zoom}px`,
                        right: `${-4 / zoom}px`,
                        width: `${12 / zoom}px`,
                        height: `${12 / zoom}px`,
                        backgroundColor: "#2563eb",
                        border: `${2 / zoom}px solid white`,
                        borderRadius: "50%",
                        cursor: "ne-resize",
                        opacity: "0",
                        transition: "opacity 0.2s",
                      }}
                      onMouseDown={(e) =>
                        handleResizeMouseDown(e, signature.id, "ne")
                      }
                    />

                    {/* Northwest handle */}
                    <div
                      className="resize-handle"
                      style={{
                        position: "absolute",
                        top: `${-4 / zoom}px`,
                        left: `${-4 / zoom}px`,
                        width: `${12 / zoom}px`,
                        height: `${12 / zoom}px`,
                        backgroundColor: "#2563eb",
                        border: `${2 / zoom}px solid white`,
                        borderRadius: "50%",
                        cursor: "nw-resize",
                        opacity: "0",
                        transition: "opacity 0.2s",
                      }}
                      onMouseDown={(e) =>
                        handleResizeMouseDown(e, signature.id, "nw")
                      }
                    />
                  </>
                )}

                {/* Drag indicator - size stays consistent */}
                {!signature.isDragging && !signature.isResizing && (
                  <div
                    className="drag-hint"
                    style={{
                      position: "absolute",
                      bottom: `${-24 / zoom}px`,
                      left: "50%",
                      transform: "translateX(-50%)",
                      backgroundColor: "#2563eb",
                      color: "white",
                      borderRadius: `${4 / zoom}px`,
                      padding: `${2 / zoom}px ${6 / zoom}px`,
                      fontSize: `${10 / zoom}px`,
                      opacity: "0",
                      transition: "opacity 0.2s",
                      pointerEvents: "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Drag to move • Resize corners
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Signature Mode Overlay */}
          {isSignatureMode && !draggedSignature && !resizingSignature && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(59, 130, 246, 0.05)",
                border: "2px dashed #60a5fa",
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: `${16 / zoom}px`,
                  left: `${16 / zoom}px`,
                  backgroundColor: "#2563eb",
                  color: "white",
                  padding: `${8 / zoom}px ${16 / zoom}px`,
                  borderRadius: `${8 / zoom}px`,
                  fontSize: `${14 / zoom}px`,
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              >
                {placementMode === "stamp"
                  ? "🖨️ Click anywhere to place stamp"
                  : "✏️ Click anywhere to place signature"}
              </div>
            </div>
          )}

          {/* Operation Overlays */}
          {draggedSignature && (
            <div
              style={{
                position: "absolute",
                top: `${16 / zoom}px`,
                right: `${16 / zoom}px`,
                backgroundColor: "#16a34a",
                color: "white",
                padding: `${8 / zoom}px ${16 / zoom}px`,
                borderRadius: `${8 / zoom}px`,
                fontSize: `${14 / zoom}px`,
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                pointerEvents: "none",
              }}
            >
              🖱️ Moving signature...
            </div>
          )}

          {resizingSignature && (
            <div
              style={{
                position: "absolute",
                top: `${16 / zoom}px`,
                right: `${16 / zoom}px`,
                backgroundColor: "#7c3aed",
                color: "white",
                padding: `${8 / zoom}px ${16 / zoom}px`,
                borderRadius: `${8 / zoom}px`,
                fontSize: `${14 / zoom}px`,
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                pointerEvents: "none",
              }}
            >
              🔧 Resizing signature...
            </div>
          )}
        </div>
      </div>

      {/* Add CSS for hover effects */}
      <style>
        {`
          .signature-container {
            border: ${2 / zoom}px solid transparent;
            border-radius: ${4 / zoom}px;
            transition: border-color 0.2s ease;
          }
        `}
      </style>
    </div>
  );
}

function ViewerFooter({
  currentPage,
  totalPages,
  setCurrentPage,
  placementMode,
  startSignaturePlacement,
  startStampPlacement,
  zoom,
  setZoom,
  isOwner,
  onSend,
  isSending,
  hasPlacedAssets,
}: {
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
  placementMode: PlacementMode;
  startSignaturePlacement: () => void;
  startStampPlacement: () => void;
  zoom: number;
  setZoom: (zoom: number) => void;
  isOwner: boolean;
  onSend: () => void;
  isSending: boolean;
  hasPlacedAssets: boolean;
}) {
  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 0.25, 0.5));
  };

  return (
    <Stack spacing={2}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <BaseText2>02.02.2025 14:45</BaseText2>

        <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <IconButton onClick={handlePrevious} disabled={currentPage <= 1}>
            <ArrowLeft />
          </IconButton>
          <BaseText>
            Стр {currentPage}/{totalPages}
          </BaseText>
          <IconButton onClick={handleNext} disabled={currentPage >= totalPages}>
            <ArrowRight />
          </IconButton>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <IconButton onClick={handleZoomIn}>
            <ZoomInIcon />
          </IconButton>
          <BaseText>{Math.round(zoom * 100)}%</BaseText>
          <IconButton onClick={handleZoomOut}>
            <ZoomOutIcon />
          </IconButton>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          backgroundColor: "background.default",
          borderRadius: "8px",
          padding: "12px",
        }}
      >
        {isOwner && (
          <>
            <PrimaryButton
              label={
                placementMode === "signature"
                  ? "Подпись: выберите место"
                  : "Подпись"
              }
              onClick={startSignaturePlacement}
            />
            <PrimaryButton
              label={
                placementMode === "stamp" ? "Печать: выберите место" : "Печать"
              }
              onClick={startStampPlacement}
            />
          </>
        )}
        {hasPlacedAssets && (
          <GreenButton onClick={onSend} loading={isSending} label="Отправить" />
        )}
      </Box>
    </Stack>
  );
}

export default function SimplePDFViewer({
  stamp,
  signature,
  isOwner,
  selectedDocument,
  fetchDocuments,
}: {
  stamp: any;
  signature: any;
  isOwner: boolean;
  selectedDocument: { id: string; file: string } | null;
  fetchDocuments: () => void;
}) {
  const signatureImageUrlFromDb = signature;
  const stampImageUrlFromDb = stamp;

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [pageImages, setPageImages] = useState<PageImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [signatures, setSignatures] = useState<SignatureType[]>([]);
  const [placementMode, setPlacementMode] = useState<PlacementMode>(null);
  const [preparedSignatureAsset, setPreparedSignatureAsset] =
    useState<PreparedAsset | null>(null);
  const [preparedStampAsset, setPreparedStampAsset] =
    useState<PreparedAsset | null>(null);
  const [zoom, setZoom] = useState(1);
  const pdfDocRef = useRef<PDFDocument | null>(null);
  const pdfjsRef = useRef<PdfJsLib | null>(null);
  const renderingPagesRef = useRef<Set<number>>(new Set());
  const renderedPagesRef = useRef<Set<number>>(new Set());
  const [isSending, setIsSending] = useState(false);
  const [hasNewAddedFile, setHasNewAddedFile] = useState(false);
  const [documentId, setDocumentId] = useState<string | null>(null);
  const activeDocumentCacheKeyRef = useRef<string | null>(null);

  const ensurePdfJs = useCallback(async (): Promise<PdfJsLib> => {
    if (pdfjsRef.current) return pdfjsRef.current;

    const { pdfjs } = await import("react-pdf");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/build/pdf.worker.min.mjs",
      import.meta.url,
    ).toString();

    pdfjsRef.current = pdfjs as unknown as PdfJsLib;
    return pdfjsRef.current;
  }, []);

  const convertUrlToPreparedAsset = useCallback(
    async (url: string): Promise<PreparedAsset> => {
      const response = await downloadDocument(url);
      if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.status}`);
      }

      const blob = await response.blob();
      const mimeType = blob.type || "image/png";
      const dataURL = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error("Failed to read image blob"));
        reader.readAsDataURL(blob);
      });

      return { dataURL, mimeType };
    },
    [],
  );

  useEffect(() => {
    let isCancelled = false;

    const loadAssets = async () => {
      try {
        if (signatureImageUrlFromDb) {
          const prepared = await convertUrlToPreparedAsset(
            signatureImageUrlFromDb,
          );
          if (!isCancelled) setPreparedSignatureAsset(prepared);
        } else {
          setPreparedSignatureAsset(null);
        }

        if (stampImageUrlFromDb) {
          const prepared = await convertUrlToPreparedAsset(stampImageUrlFromDb);
          if (!isCancelled) setPreparedStampAsset(prepared);
        } else {
          setPreparedStampAsset(null);
        }
      } catch (error) {
        console.error("Error preparing signature/stamp assets:", error);
        if (!isCancelled) {
          setPreparedSignatureAsset(null);
          setPreparedStampAsset(null);
        }
      }
    };

    void loadAssets();
    return () => {
      isCancelled = true;
    };
  }, [signatureImageUrlFromDb, stampImageUrlFromDb, convertUrlToPreparedAsset]);

  const startSignaturePlacement = () => {
    if (!pdfFile) {
      alert("Please upload a PDF first.");
      return;
    }
    if (!preparedSignatureAsset) {
      alert("Signature image is not ready yet.");
      return;
    }
    setPlacementMode((prev) => (prev === "signature" ? null : "signature"));
  };

  const startStampPlacement = () => {
    if (!pdfFile) {
      alert("Please upload a PDF first.");
      return;
    }
    if (!preparedStampAsset) {
      alert("Stamp image is not ready yet.");
      return;
    }
    setPlacementMode((prev) => (prev === "stamp" ? null : "stamp"));
  };

  const renderPage = useCallback(async (pageNum: number): Promise<void> => {
    const pdf = pdfDocRef.current;
    if (
      !pdf ||
      pageNum < 1 ||
      pageNum > pdf.numPages ||
      renderingPagesRef.current.has(pageNum) ||
      renderedPagesRef.current.has(pageNum)
    ) {
      return;
    }

    renderingPagesRef.current.add(pageNum);

    try {
      const page: PDFPage = await pdf.getPage(pageNum);
      const viewport: PDFViewport = page.getViewport({ scale: 2 });

      const canvas: HTMLCanvasElement = document.createElement("canvas");
      const context: CanvasRenderingContext2D | null = canvas.getContext("2d");
      if (!context) return;

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      await page.render({
        canvasContext: context,
        viewport: viewport,
      }).promise;

      const image: PageImage = {
        pageNumber: pageNum,
        dataUrl: canvas.toDataURL(),
        width: viewport.width,
        height: viewport.height,
      };

      renderedPagesRef.current.add(pageNum);
      setPageImages((prev) => {
        if (prev.some((img) => img.pageNumber === pageNum)) return prev;
        return [...prev, image].sort((a, b) => a.pageNumber - b.pageNumber);
      });
    } finally {
      renderingPagesRef.current.delete(pageNum);
    }
  }, []);

  const loadPdfFile = useCallback(
    async (file: File, cacheKey?: string) => {
      setLoading(true);
      try {
        if (cacheKey) {
          setHasNewAddedFile(false);
          const cached = pdfDocumentCache.get(cacheKey);
          if (cached) {
            activeDocumentCacheKeyRef.current = cacheKey;
            pdfDocRef.current = cached.pdf;
            setPdfFile(cached.file);
            setTotalPages(cached.totalPages);
            setCurrentPage(1);
            setPageImages(cached.pageImages);
            setSignatures([]);
            renderingPagesRef.current.clear();
            renderedPagesRef.current.clear();
            for (const page of cached.pageImages) {
              renderedPagesRef.current.add(page.pageNumber);
            }
            return;
          }
        } else {
          activeDocumentCacheKeyRef.current = null;
        }

        setPdfFile(file);
        const pdfjs = await ensurePdfJs();
        const arrayBuffer = await file.arrayBuffer();
        const pdf: PDFDocument = await pdfjs.getDocument({
          data: arrayBuffer,
        }).promise;
        pdfDocRef.current = pdf;
        renderedPagesRef.current.clear();
        renderingPagesRef.current.clear();
        setPageImages([]);
        setTotalPages(pdf.numPages);
        setCurrentPage(1);
        await renderPage(1);
        void renderPage(2);
        setSignatures([]);

        if (cacheKey) {
          activeDocumentCacheKeyRef.current = cacheKey;
          pdfDocumentCache.set(cacheKey, {
            file,
            pdf,
            totalPages: pdf.numPages,
            pageImages: [],
          });
        }
      } catch (error) {
        console.error("Error loading PDF:", error);
        alert("Error loading PDF file");
      } finally {
        setLoading(false);
      }
    },
    [ensurePdfJs, renderPage],
  );

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const input = event.target;
    const file = input?.files?.[0];
    if (!file || file.type !== "application/pdf") {
      alert("Please select a valid PDF file");
      return;
    }

    setHasNewAddedFile(true);
    await loadPdfFile(file);
  };

  useEffect(() => {
    if (!selectedDocument?.file) {
      setDocumentId(null);
      setPdfFile(null);
      setCurrentPage(1);
      setTotalPages(0);
      setPageImages([]);
      setSignatures([]);
      setHasNewAddedFile(false);
      setPlacementMode(null);
      setLoading(false);
      activeDocumentCacheKeyRef.current = null;
      pdfDocRef.current = null;
      renderingPagesRef.current.clear();
      renderedPagesRef.current.clear();
      return;
    }

    let isCancelled = false;
    const cacheKey = `${selectedDocument.id}:${selectedDocument.file}`;
    setDocumentId(selectedDocument.id);

    const loadSelectedDocument = async () => {
      const cached = pdfDocumentCache.get(cacheKey);
      if (cached) {
        await loadPdfFile(cached.file, cacheKey);
        return;
      }

      try {
        setLoading(true);
        const response = await downloadDocument(selectedDocument.id);
        if (!response.ok) {
          throw new Error(`Failed to fetch PDF: ${response.status}`);
        }
        const blob = await response.blob();
        if (isCancelled) return;

        const urlFileName =
          selectedDocument.file.split("/").pop()?.split("?")[0] || "";
        const fileName =
          urlFileName ||
          `document-${selectedDocument.id}.${blob.type.includes("pdf") ? "pdf" : "bin"}`;
        const file = new File([blob], fileName, {
          type: blob.type || "application/pdf",
        });

        await loadPdfFile(file, cacheKey);
      } catch (error) {
        console.error("Error loading selected document:", error);
        if (!isCancelled) {
          alert("Error loading selected document");
          setLoading(false);
        }
      }
    };

    void loadSelectedDocument();

    return () => {
      isCancelled = true;
    };
  }, [selectedDocument, loadPdfFile]);

  useEffect(() => {
    const cacheKey = activeDocumentCacheKeyRef.current;
    const pdf = pdfDocRef.current;
    if (!cacheKey || !pdf || !pdfFile) return;

    const previous = pdfDocumentCache.get(cacheKey);
    const nextImages =
      pageImages.length >= (previous?.pageImages.length || 0)
        ? pageImages
        : (previous?.pageImages ?? []);

    pdfDocumentCache.set(cacheKey, {
      file: pdfFile,
      pdf,
      totalPages,
      pageImages: nextImages,
    });
  }, [pageImages, totalPages, pdfFile]);

  const generateSignedPdfBytes = useCallback(
    async (sourceFile?: File | null): Promise<Uint8Array> => {
      const targetPdfFile = sourceFile ?? pdfFile;
      if (!targetPdfFile) {
        throw new Error("No PDF file provided");
      }

      if (signatures.length === 0) {
        return new Uint8Array(await targetPdfFile.arrayBuffer());
      }

      const sourcePdf = pdfDocRef.current;
      if (!sourcePdf) {
        throw new Error("Source PDF is not ready");
      }

      const arrayBuffer = await targetPdfFile.arrayBuffer();
      const signedPdfDoc = await PDFLibDocument.load(arrayBuffer);
      const pages = signedPdfDoc.getPages();

      const signaturesByPage: { [key: string]: SignatureType[] } = {};
      signatures.forEach((sig) => {
        if (!signaturesByPage[sig.page]) {
          signaturesByPage[sig.page] = [];
        }
        signaturesByPage[sig.page].push(sig);
      });

      const embeddedImageCache = new Map<string, any>();

      for (const [pageNum, pageSignatures] of Object.entries(
        signaturesByPage,
      )) {
        const pageIndex = parseInt(pageNum, 10);
        const page = pages[pageIndex - 1];
        if (!page) continue;

        const { width: pdfWidth, height: pdfHeight } = page.getSize();
        const sourcePage: PDFPage = await sourcePdf.getPage(pageIndex);
        const sourceViewport: PDFViewport = sourcePage.getViewport({
          scale: 2,
        });

        const originalDisplayWidth = sourceViewport.width / 2;
        const originalDisplayHeight = sourceViewport.height / 2;
        const scaleX = pdfWidth / originalDisplayWidth;
        const scaleY = pdfHeight / originalDisplayHeight;

        for (const signature of pageSignatures) {
          try {
            const mimeType = signature.mimeType || "image/png";
            const cacheKey = `${mimeType}:${signature.dataURL}`;
            let embeddedImage = embeddedImageCache.get(cacheKey);

            if (!embeddedImage) {
              const signatureImageBytes = await fetch(signature.dataURL).then(
                (res) => res.arrayBuffer(),
              );
              const isJpg =
                mimeType === "image/jpeg" || mimeType === "image/jpg";
              embeddedImage = isJpg
                ? await signedPdfDoc.embedJpg(signatureImageBytes)
                : await signedPdfDoc.embedPng(signatureImageBytes);
              embeddedImageCache.set(cacheKey, embeddedImage);
            }

            const pdfX = signature.x * scaleX;
            const pdfY =
              pdfHeight - signature.y * scaleY - signature.height * scaleY;
            const pdfSigWidth = signature.width * scaleX;
            const pdfSigHeight = signature.height * scaleY;

            page.drawImage(embeddedImage, {
              x: pdfX,
              y: pdfY,
              width: pdfSigWidth,
              height: pdfSigHeight,
            });
          } catch (error) {
            console.error("Error adding signature to page:", error);
          }
        }
      }

      return signedPdfDoc.save();
    },
    [pdfFile, signatures],
  );

  const downloadSignedPDF = async () => {
    if (!pdfFile && !selectedDocument) {
      alert("No PDF to download");
      return;
    }

    setLoading(true);

    try {
      let sourceFile: File | null = pdfFile;

      if (selectedDocument) {
        const cacheKey = `${selectedDocument.id}:${selectedDocument.file}`;
        const cached = pdfDocumentCache.get(cacheKey);

        if (cached?.file) {
          sourceFile = cached.file;
        } else {
          const response = await downloadDocument(selectedDocument.id);
          if (!response.ok) {
            throw new Error(`Failed to fetch PDF: ${response.status}`);
          }
          const blob = await response.blob();
          const urlFileName =
            selectedDocument.file.split("/").pop()?.split("?")[0] || "";
          const fileName =
            urlFileName ||
            `document-${selectedDocument.id}.${blob.type.includes("pdf") ? "pdf" : "bin"}`;
          sourceFile = new File([blob], fileName, {
            type: blob.type || "application/pdf",
          });
        }
      }

      if (!sourceFile) {
        throw new Error("No PDF file provided");
      }

      const pdfBytes = await generateSignedPdfBytes(sourceFile);

      // Create download link
      const blob = new Blob([Buffer.from(pdfBytes)], {
        type: "application/pdf",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download =
        signatures.length > 0
          ? "signed-document.pdf"
          : sourceFile.name || "document.pdf";
      link.click();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error creating signed PDF:", error);
      alert("Error creating signed PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendPdf = async () => {
    console.log("Attempting to send PDF with signatures...");
    if (!pdfFile) {
      alert("No PDF to send");
      return;
    }

    try {
      setIsSending(true);
      const fileToSend =
        signatures.length > 0
          ? new File(
              [
                new Blob([
                  new Uint8Array(await generateSignedPdfBytes()).buffer,
                ]),
              ],
              pdfFile.name,
              {
                type: "application/pdf",
              },
            )
          : pdfFile;
      const data = new FormData();
      data.append("file", fileToSend);
      data.append("sign_status", isOwner ? "signed" : "pending");

      const createdDocument = await createDocument(data);
      if (!hasNewAddedFile && documentId) {
        await deleteDocument(documentId);
      }
      setDocumentId(createdDocument.id);
      setHasNewAddedFile(false);
      enqueueSnackbar("Файл успешно загружен", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      fetchDocuments();
    } catch (error) {
      console.error("Error sending PDF:", error);
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    if (!pdfDocRef.current || totalPages === 0) return;
    void renderPage(currentPage);
    void renderPage(currentPage + 1);
    void renderPage(currentPage - 1);
  }, [currentPage, totalPages, renderPage]);

  if (loading) {
    return (
      <CardLayout>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "400px",
          }}
        >
          <BaseText>Loading PDF...</BaseText>
        </Box>
      </CardLayout>
    );
  }

  return (
    <CardLayout>
      <Box
        sx={{
          display: "grid",
          gridTemplateRows: "auto 1fr auto", // Header, PdfView (flexible), Footer
          height: "80vh", // Fixed height for the entire viewer
          gap: "1rem",
        }}
      >
        <ViewerHeader
          name={pdfFile?.name}
          handleFiles={handleFileUpload}
          downloadSignedPDF={downloadSignedPDF}
        />

        <Box
          sx={{
            overflow: "hidden", // Prevent this container from scrolling
            minHeight: 0, // Important for grid items to shrink
          }}
        >
          <PdfView
            signatures={signatures}
            pdfFile={pdfFile}
            currentPage={currentPage}
            pageImages={pageImages}
            isSignatureMode={placementMode !== null}
            setSignatures={setSignatures}
            placementMode={placementMode}
            signatureImageUrl={preparedSignatureAsset?.dataURL || ""}
            stampImageUrl={preparedStampAsset?.dataURL || ""}
            signatureMimeType={preparedSignatureAsset?.mimeType || "image/png"}
            stampMimeType={preparedStampAsset?.mimeType || "image/png"}
            finishPlacement={() => setPlacementMode(null)}
            zoom={zoom}
          />
        </Box>

        <ViewerFooter
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
          placementMode={placementMode}
          startSignaturePlacement={startSignaturePlacement}
          startStampPlacement={startStampPlacement}
          zoom={zoom}
          setZoom={setZoom}
          isOwner={isOwner}
          onSend={handleSendPdf}
          isSending={isSending}
          hasPlacedAssets={signatures.length > 0 || hasNewAddedFile}
        />
      </Box>
    </CardLayout>
  );
}
