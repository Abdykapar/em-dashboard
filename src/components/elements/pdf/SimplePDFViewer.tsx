/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useEffect, useRef, useState } from 'react';
import CardLayout from '../../layouts/CardLayout';
import { Box, IconButton, Stack, styled } from '@mui/material';
import DocumentText from '../../icons/DocumentText';
import BaseText, { BaseText2 } from '../Texts';
import FrameIcon from '../../icons/FrameIcon';
import PrintIcon from '../../icons/PrintIcon';
import ExportIcon from '../../icons/ExportIcon';
import ArrowLeft from '../../icons/ArrowLeft';
import ArrowRight from '../../icons/ArrowRight';
import ZoomInIcon from '../../icons/ZoomInIcon';
import ZoomOutIcon from '../../icons/ZoomOutIcon';
import PrimaryButton, { GreenButton } from '../buttons/Buttons';

// Extend Window interface to include external libraries
declare global {
  interface Window {
    pdfjsLib: any;
    PDFLib: any;
  }
}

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
  render: (params: {
    canvasContext: CanvasRenderingContext2D | null;
    viewport: PDFViewport;
  }) => { promise: Promise<void> };
}

interface PDFViewport {
  width: number;
  height: number;
}

interface SignaturePoint {
  x: number;
  y: number;
}

interface SignatureType {
  id: number;
  dataURL: string;
  x: number;
  y: number;
  page: number;
  width: number;
  height: number;
  isDragging?: boolean;
  isResizing?: boolean;
}

interface SignaturePosition {
  x: number;
  y: number;
  page: number;
}

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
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
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'grey.400',
        padding: '8px 1rem',
        borderRadius: '8px 8px 0 0',
        color: 'text3.main',
      }}
    >
      <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <DocumentText color='var(--mui-palette-whiteGrey-main)' />
        <BaseText>{name || 'No file selected'}</BaseText>
      </Box>

      <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <IconButton onClick={downloadSignedPDF}>
          <FrameIcon width='24px' height='24px' />
        </IconButton>
        <IconButton>
          <PrintIcon />
        </IconButton>
        <IconButton component='label' role={undefined}>
          <ExportIcon />
          <VisuallyHiddenInput
            type='file'
            accept='.pdf'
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
  setSignaturePosition: (position: SignaturePosition) => void;
  setShowSignaturePad: (show: boolean) => void;
  setSignatures: (signatures: SignatureType[]) => void;
  zoom: number;
}

function PdfView({
  signatures,
  currentPage,
  pageImages,
  isSignatureMode,
  setSignaturePosition,
  setShowSignaturePad,
  setSignatures,
  zoom,
}: PdfViewProps) {
  const [draggedSignature, setDraggedSignature] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizingSignature, setResizingSignature] = useState<number | null>(
    null
  );
  const [resizeHandle, setResizeHandle] = useState<string>('');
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
      draggedSignature !== null ||
      resizingSignature !== null
    )
      return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / zoom;
    const y = (event.clientY - rect.top) / zoom;

    setSignaturePosition({ x, y, page: currentPage });
    setShowSignaturePad(true);
  };

  const handleSignatureMouseDown = (
    event: React.MouseEvent<HTMLDivElement>,
    signatureId: number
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
        sig.id === signatureId ? { ...sig, isDragging: true } : sig
      )
    );
  };

  const handleResizeMouseDown = (
    event: React.MouseEvent<HTMLDivElement>,
    signatureId: number,
    handle: string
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
        sig.id === signatureId ? { ...sig, isResizing: true } : sig
      )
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
            : sig
        )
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
        case 'se': // Southeast corner
          newWidth = Math.max(minWidth, resizeStartData.width + deltaX);
          newHeight = Math.max(minHeight, resizeStartData.height + deltaY);
          break;
        case 'sw': // Southwest corner
          newWidth = Math.max(minWidth, resizeStartData.width - deltaX);
          newHeight = Math.max(minHeight, resizeStartData.height + deltaY);
          newX = resizeStartData.x + (resizeStartData.width - newWidth);
          break;
        case 'ne': // Northeast corner
          newWidth = Math.max(minWidth, resizeStartData.width + deltaX);
          newHeight = Math.max(minHeight, resizeStartData.height - deltaY);
          newY = resizeStartData.y + (resizeStartData.height - newHeight);
          break;
        case 'nw': // Northwest corner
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
            : sig
        )
      );
    }
  };

  const handleMouseUp = () => {
    if (draggedSignature !== null) {
      // Remove dragging state
      setSignatures(
        signatures.map((sig) =>
          sig.id === draggedSignature ? { ...sig, isDragging: false } : sig
        )
      );

      setDraggedSignature(null);
      setDragOffset({ x: 0, y: 0 });
    }

    if (resizingSignature !== null) {
      // Remove resizing state
      setSignatures(
        signatures.map((sig) =>
          sig.id === resizingSignature ? { ...sig, isResizing: false } : sig
        )
      );

      setResizingSignature(null);
      setResizeHandle('');
      setResizeStartData(null);
    }
  };

  const removeSignature = (id: number) => {
    setSignatures(signatures.filter((sig) => sig.id !== id));
  };

  const currentPageImage = pageImages.find(
    (img) => img.pageNumber === currentPage
  );
  const currentPageSignatures = signatures.filter(
    (sig) => sig.page === currentPage
  );

  if (!currentPageImage) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <BaseText>Выберите документ для чтение</BaseText>
      </Box>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
        height: '60vh', // Fixed height for the viewer
        overflow: 'auto', // Enable scrolling
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        backgroundColor: '#f9fafb',
      }}
    >
      <div
        style={{
          padding: '20px',
          minWidth: 'fit-content',
          minHeight: 'fit-content',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}
      >
        <div
          style={{
            position: 'relative',
            border: '2px solid #d1d5db',
            display: 'inline-block',
            backgroundColor: 'white',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            cursor: isSignatureMode ? 'crosshair' : 'default',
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
              display: 'block',
              width: (currentPageImage.width / 2) * zoom,
              height: (currentPageImage.height / 2) * zoom,
            }}
          />

          {/* Signature Overlay */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              pointerEvents: 'none',
            }}
          >
            {currentPageSignatures.map((signature) => (
              <div
                key={signature.id}
                className='signature-container'
                style={{
                  position: 'absolute',
                  left: signature.x * zoom,
                  top: signature.y * zoom,
                  width: signature.width * zoom,
                  height: signature.height * zoom,
                  pointerEvents: 'auto',
                  cursor: signature.isDragging
                    ? 'grabbing'
                    : signature.isResizing
                    ? 'default'
                    : 'grab',
                  zIndex:
                    signature.isDragging || signature.isResizing ? 1000 : 1,
                  opacity:
                    signature.isDragging || signature.isResizing ? 0.8 : 1,
                  transform:
                    signature.isDragging || signature.isResizing
                      ? 'scale(1.02)'
                      : 'scale(1)',
                  transition:
                    signature.isDragging || signature.isResizing
                      ? 'none'
                      : 'transform 0.2s ease',
                }}
                onMouseDown={(e) => handleSignatureMouseDown(e, signature.id)}
                onMouseEnter={(e) => {
                  if (!signature.isDragging && !signature.isResizing) {
                    const button =
                      e.currentTarget.querySelector('.delete-button');
                    const hint = e.currentTarget.querySelector('.drag-hint');
                    const handles =
                      e.currentTarget.querySelectorAll('.resize-handle');
                    if (button) (button as HTMLElement).style.opacity = '1';
                    if (hint) (hint as HTMLElement).style.opacity = '1';
                    handles.forEach(
                      (handle) => ((handle as HTMLElement).style.opacity = '1')
                    );
                  }
                }}
                onMouseLeave={(e) => {
                  if (!signature.isDragging && !signature.isResizing) {
                    const button =
                      e.currentTarget.querySelector('.delete-button');
                    const hint = e.currentTarget.querySelector('.drag-hint');
                    const handles =
                      e.currentTarget.querySelectorAll('.resize-handle');
                    if (button) (button as HTMLElement).style.opacity = '0';
                    if (hint) (hint as HTMLElement).style.opacity = '0';
                    handles.forEach(
                      (handle) => ((handle as HTMLElement).style.opacity = '0')
                    );
                  }
                }}
              >
                <img
                  src={signature.dataURL}
                  alt='Signature'
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                    pointerEvents: 'none',
                  }}
                  draggable={false}
                />

                {/* Delete button - size stays consistent */}
                {!signature.isDragging && !signature.isResizing && (
                  <button
                    className='delete-button'
                    onClick={(e) => {
                      e.stopPropagation();
                      removeSignature(signature.id);
                    }}
                    style={{
                      position: 'absolute',
                      top: `${-8 / zoom}px`,
                      right: `${-8 / zoom}px`,
                      backgroundColor: '#ef4444',
                      color: 'white',
                      borderRadius: '50%',
                      width: `${24 / zoom}px`,
                      height: `${24 / zoom}px`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: '0',
                      transition: 'opacity 0.2s',
                      fontSize: `${12 / zoom}px`,
                      border: 'none',
                      cursor: 'pointer',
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
                      className='resize-handle'
                      style={{
                        position: 'absolute',
                        bottom: `${-4 / zoom}px`,
                        right: `${-4 / zoom}px`,
                        width: `${12 / zoom}px`,
                        height: `${12 / zoom}px`,
                        backgroundColor: '#2563eb',
                        border: `${2 / zoom}px solid white`,
                        borderRadius: '50%',
                        cursor: 'se-resize',
                        opacity: '0',
                        transition: 'opacity 0.2s',
                      }}
                      onMouseDown={(e) =>
                        handleResizeMouseDown(e, signature.id, 'se')
                      }
                    />

                    {/* Southwest handle */}
                    <div
                      className='resize-handle'
                      style={{
                        position: 'absolute',
                        bottom: `${-4 / zoom}px`,
                        left: `${-4 / zoom}px`,
                        width: `${12 / zoom}px`,
                        height: `${12 / zoom}px`,
                        backgroundColor: '#2563eb',
                        border: `${2 / zoom}px solid white`,
                        borderRadius: '50%',
                        cursor: 'sw-resize',
                        opacity: '0',
                        transition: 'opacity 0.2s',
                      }}
                      onMouseDown={(e) =>
                        handleResizeMouseDown(e, signature.id, 'sw')
                      }
                    />

                    {/* Northeast handle */}
                    <div
                      className='resize-handle'
                      style={{
                        position: 'absolute',
                        top: `${-4 / zoom}px`,
                        right: `${-4 / zoom}px`,
                        width: `${12 / zoom}px`,
                        height: `${12 / zoom}px`,
                        backgroundColor: '#2563eb',
                        border: `${2 / zoom}px solid white`,
                        borderRadius: '50%',
                        cursor: 'ne-resize',
                        opacity: '0',
                        transition: 'opacity 0.2s',
                      }}
                      onMouseDown={(e) =>
                        handleResizeMouseDown(e, signature.id, 'ne')
                      }
                    />

                    {/* Northwest handle */}
                    <div
                      className='resize-handle'
                      style={{
                        position: 'absolute',
                        top: `${-4 / zoom}px`,
                        left: `${-4 / zoom}px`,
                        width: `${12 / zoom}px`,
                        height: `${12 / zoom}px`,
                        backgroundColor: '#2563eb',
                        border: `${2 / zoom}px solid white`,
                        borderRadius: '50%',
                        cursor: 'nw-resize',
                        opacity: '0',
                        transition: 'opacity 0.2s',
                      }}
                      onMouseDown={(e) =>
                        handleResizeMouseDown(e, signature.id, 'nw')
                      }
                    />
                  </>
                )}

                {/* Drag indicator - size stays consistent */}
                {!signature.isDragging && !signature.isResizing && (
                  <div
                    className='drag-hint'
                    style={{
                      position: 'absolute',
                      bottom: `${-24 / zoom}px`,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: '#2563eb',
                      color: 'white',
                      borderRadius: `${4 / zoom}px`,
                      padding: `${2 / zoom}px ${6 / zoom}px`,
                      fontSize: `${10 / zoom}px`,
                      opacity: '0',
                      transition: 'opacity 0.2s',
                      pointerEvents: 'none',
                      whiteSpace: 'nowrap',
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
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(59, 130, 246, 0.05)',
                border: '2px dashed #60a5fa',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: `${16 / zoom}px`,
                  left: `${16 / zoom}px`,
                  backgroundColor: '#2563eb',
                  color: 'white',
                  padding: `${8 / zoom}px ${16 / zoom}px`,
                  borderRadius: `${8 / zoom}px`,
                  fontSize: `${14 / zoom}px`,
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              >
                ✏️ Click anywhere to add signature
              </div>
            </div>
          )}

          {/* Operation Overlays */}
          {draggedSignature && (
            <div
              style={{
                position: 'absolute',
                top: `${16 / zoom}px`,
                right: `${16 / zoom}px`,
                backgroundColor: '#16a34a',
                color: 'white',
                padding: `${8 / zoom}px ${16 / zoom}px`,
                borderRadius: `${8 / zoom}px`,
                fontSize: `${14 / zoom}px`,
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                pointerEvents: 'none',
              }}
            >
              🖱️ Moving signature...
            </div>
          )}

          {resizingSignature && (
            <div
              style={{
                position: 'absolute',
                top: `${16 / zoom}px`,
                right: `${16 / zoom}px`,
                backgroundColor: '#7c3aed',
                color: 'white',
                padding: `${8 / zoom}px ${16 / zoom}px`,
                borderRadius: `${8 / zoom}px`,
                fontSize: `${14 / zoom}px`,
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                pointerEvents: 'none',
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
  setIsSignatureMode,
  isSignatureMode,
  zoom,
  setZoom,
}: {
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
  setIsSignatureMode: (mode: boolean) => void;
  isSignatureMode: boolean;
  zoom: number;
  setZoom: (zoom: number) => void;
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
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <BaseText2>02.02.2025 14:45</BaseText2>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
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

        <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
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
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          backgroundColor: 'background.default',
          borderRadius: '8px',
          padding: '12px',
        }}
      >
        <PrimaryButton
          label={isSignatureMode ? 'Выйти из режима подписи' : 'Подпись'}
          onClick={() => setIsSignatureMode(!isSignatureMode)}
        />
        <PrimaryButton label='Печать' onClick={() => window.print()} />
        <GreenButton label='Отправить' />
      </Box>
    </Stack>
  );
}

function SignatureModal({
  setCurrentSignature,
  setShowSignaturePad,
  setIsSignatureMode,
  currentSignature,
  setSignatures,
  signatures,
  signaturePosition,
}: {
  setCurrentSignature: React.Dispatch<React.SetStateAction<SignaturePoint[]>>;
  setShowSignaturePad: (show: boolean) => void;
  setIsSignatureMode: (mode: boolean) => void;
  currentSignature: SignaturePoint[];
  setSignatures: (signatures: SignatureType[]) => void;
  signatures: SignatureType[];
  signaturePosition: SignaturePosition;
}) {
  const signatureCanvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Initialize signature canvas
  useEffect(() => {
    if (signatureCanvasRef.current) {
      const canvas = signatureCanvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, []);

  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setIsDrawing(true);
    setCurrentSignature([{ x, y }]);

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = signatureCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();

    setCurrentSignature((prev: SignaturePoint[]) => [...prev, { x, y }]);
  };

  const clearSignature = () => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setCurrentSignature([]);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
    }
  };

  const saveSignature = () => {
    const canvas = signatureCanvasRef.current;
    if (!canvas || currentSignature.length === 0) return;

    const signatureDataURL = canvas.toDataURL('image/png');
    const newSignature: SignatureType = {
      id: Date.now(),
      dataURL: signatureDataURL,
      x: signaturePosition.x,
      y: signaturePosition.y,
      page: signaturePosition.page,
      width: 200,
      height: 100,
    };

    setSignatures([...signatures, newSignature]);
    setShowSignaturePad(false);
    setIsSignatureMode(false);
    clearSignature();
  };

  const handleCancel = () => {
    setShowSignaturePad(false);
    setIsSignatureMode(false);
    clearSignature();
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1300,
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '24px',
          maxWidth: '512px',
          width: '100%',
          margin: '16px',
          boxShadow:
            '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        }}
      >
        <h3
          style={{
            fontSize: '20px',
            fontWeight: 'bold',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          ✏️ Создать подпись
        </h3>

        <div
          style={{
            border: '2px solid #d1d5db',
            borderRadius: '8px',
            marginBottom: '16px',
            backgroundColor: 'white',
          }}
        >
          <canvas
            ref={signatureCanvasRef}
            width={450}
            height={200}
            style={{
              width: '100%',
              height: '100%',
              cursor: 'crosshair',
              borderRadius: '8px',
            }}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
          />
        </div>

        <div
          style={{
            fontSize: '14px',
            color: '#6b7280',
            marginBottom: '16px',
            backgroundColor: '#eff6ff',
            padding: '12px',
            borderRadius: '4px',
            borderLeft: '4px solid #60a5fa',
          }}
        >
          <strong>💡 Совет:</strong> Нарисуйте подпись четко с помощью мыши или
          тачпада. Она будет добавлена в PDF документ.
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <button
            onClick={clearSignature}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              backgroundColor: '#6b7280',
              color: 'white',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
            onMouseOver={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = '#4b5563')
            }
            onMouseOut={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = '#6b7280')
            }
          >
            🗑️ Очистить
          </button>

          <div
            style={{
              display: 'flex',
              gap: '12px',
            }}
          >
            <button
              onClick={handleCancel}
              style={{
                padding: '8px 16px',
                backgroundColor: '#d1d5db',
                color: '#374151',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) =>
                ((e.target as HTMLElement).style.backgroundColor = '#9ca3af')
              }
              onMouseOut={(e) =>
                ((e.target as HTMLElement).style.backgroundColor = '#d1d5db')
              }
            >
              Отмена
            </button>
            <button
              onClick={saveSignature}
              disabled={currentSignature.length === 0}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                backgroundColor:
                  currentSignature.length === 0 ? '#9ca3af' : '#16a34a',
                color: 'white',
                borderRadius: '8px',
                border: 'none',
                cursor:
                  currentSignature.length === 0 ? 'not-allowed' : 'pointer',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => {
                if (currentSignature.length > 0) {
                  (e.target as HTMLElement).style.backgroundColor = '#15803d';
                }
              }}
              onMouseOut={(e) => {
                if (currentSignature.length > 0) {
                  (e.target as HTMLElement).style.backgroundColor = '#16a34a';
                }
              }}
            >
              💾 Добавить в PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SimplePDFViewer() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [pageImages, setPageImages] = useState<PageImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [signatures, setSignatures] = useState<SignatureType[]>([]);
  const [currentSignature, setCurrentSignature] = useState<SignaturePoint[]>(
    []
  );
  const [showSignaturePad, setShowSignaturePad] = useState(false);
  const [isSignatureMode, setIsSignatureMode] = useState(false);
  const [signaturePosition, setSignaturePosition] = useState<SignaturePosition>(
    { x: 0, y: 0, page: 1 }
  );
  const [zoom, setZoom] = useState(1);

  // Load PDF.js from CDN
  useEffect(() => {
    const loadPdfJs = async () => {
      if (!window.pdfjsLib) {
        const script = document.createElement('script');
        script.src =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        script.onload = () => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        };
        document.head.appendChild(script);
      }
    };
    loadPdfJs();
  }, []);

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const input = event.target;
    const file = input?.files?.[0];
    if (!file || file.type !== 'application/pdf') {
      alert('Please select a valid PDF file');
      return;
    }

    setLoading(true);
    setPdfFile(file);

    try {
      const arrayBuffer = await file.arrayBuffer();

      // Load with PDF.js for rendering
      if (window.pdfjsLib) {
        const pdf: PDFDocument = await window.pdfjsLib.getDocument({
          data: arrayBuffer,
        }).promise;
        // setPdfDoc(pdf);
        setTotalPages(pdf.numPages);
        setCurrentPage(1);
        await renderAllPages(pdf);
      }

      setSignatures([]);
    } catch (error) {
      console.error('Error loading PDF:', error);
      alert('Error loading PDF file');
    } finally {
      setLoading(false);
    }
  };

  // Load pdf-lib for PDF manipulation
  const loadPdfLib = async () => {
    if (!window.PDFLib) {
      const script = document.createElement('script');
      script.src =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';
      document.head.appendChild(script);

      return new Promise<void>((resolve) => {
        script.onload = () => resolve();
      });
    }
  };

  const downloadSignedPDF = async () => {
    if (!pdfFile || signatures.length === 0) {
      alert('No signatures to save');
      return;
    }

    setLoading(true);

    try {
      // Load pdf-lib if not already loaded
      await loadPdfLib();

      const { PDFDocument } = window.PDFLib;

      // Load the original PDF
      const arrayBuffer = await pdfFile.arrayBuffer();
      const signedPdfDoc = await PDFDocument.load(arrayBuffer);
      const pages = signedPdfDoc.getPages();

      // Group signatures by page
      const signaturesByPage: { [key: string]: SignatureType[] } = {};
      signatures.forEach((sig) => {
        if (!signaturesByPage[sig.page]) {
          signaturesByPage[sig.page] = [];
        }
        signaturesByPage[sig.page].push(sig);
      });

      // Add signatures to each page
      for (const [pageNum, pageSignatures] of Object.entries(
        signaturesByPage
      )) {
        const page = pages[parseInt(pageNum) - 1];
        const { width: pdfWidth, height: pdfHeight } = page.getSize();

        // Get the corresponding page image to calculate scaling
        const pageImage = pageImages.find(
          (img) => img.pageNumber === parseInt(pageNum)
        );
        if (!pageImage) continue;

        // Calculate scaling factors
        // pageImage dimensions are at 2x scale (from renderAllPages)
        // Display dimensions are pageImage/2 (from PdfView)
        // But we need to account for the base scale that was applied for fitting
        const originalDisplayWidth = pageImage.width / 2;
        const originalDisplayHeight = pageImage.height / 2;

        // Scale factors to convert from display coordinates to PDF coordinates
        const scaleX = pdfWidth / originalDisplayWidth;
        const scaleY = pdfHeight / originalDisplayHeight;

        for (const signature of pageSignatures) {
          try {
            // Convert signature to PNG and embed it
            const signatureImageBytes = await fetch(signature.dataURL).then(
              (res) => res.arrayBuffer()
            );
            const signatureImage = await signedPdfDoc.embedPng(
              signatureImageBytes
            );

            // Convert display coordinates to PDF coordinates
            // Note: signature coordinates are stored in original display coordinates (before any scaling)
            const pdfX = signature.x * scaleX;
            const pdfY =
              pdfHeight - signature.y * scaleY - signature.height * scaleY;
            const pdfSigWidth = signature.width * scaleX;
            const pdfSigHeight = signature.height * scaleY;

            page.drawImage(signatureImage, {
              x: pdfX,
              y: pdfY,
              width: pdfSigWidth,
              height: pdfSigHeight,
            });
          } catch (error) {
            console.error('Error adding signature to page:', error);
          }
        }
      }

      // Save the PDF
      const pdfBytes = await signedPdfDoc.save();

      // Create download link
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'signed-document.pdf';
      link.click();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error creating signed PDF:', error);
      alert('Error creating signed PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderAllPages = async (pdf: PDFDocument): Promise<void> => {
    const images: PageImage[] = [];
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page: PDFPage = await pdf.getPage(pageNum);
      const viewport: PDFViewport = page.getViewport({ scale: 2 });

      const canvas: HTMLCanvasElement = document.createElement('canvas');
      const context: CanvasRenderingContext2D | null = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      await page.render({
        canvasContext: context,
        viewport: viewport,
      }).promise;

      images.push({
        pageNumber: pageNum,
        dataUrl: canvas.toDataURL(),
        width: viewport.width,
        height: viewport.height,
      });
    }
    setPageImages(images);
  };

  if (loading) {
    return (
      <CardLayout>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '400px',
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
          display: 'grid',
          gridTemplateRows: 'auto 1fr auto', // Header, PdfView (flexible), Footer
          height: '80vh', // Fixed height for the entire viewer
          gap: '1rem',
        }}
      >
        <ViewerHeader
          name={pdfFile?.name}
          handleFiles={handleFileUpload}
          downloadSignedPDF={downloadSignedPDF}
        />

        <Box
          sx={{
            overflow: 'hidden', // Prevent this container from scrolling
            minHeight: 0, // Important for grid items to shrink
          }}
        >
          <PdfView
            signatures={signatures}
            pdfFile={pdfFile}
            currentPage={currentPage}
            pageImages={pageImages}
            isSignatureMode={isSignatureMode}
            setSignaturePosition={setSignaturePosition}
            setShowSignaturePad={setShowSignaturePad}
            setSignatures={setSignatures}
            zoom={zoom}
          />
        </Box>

        <ViewerFooter
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
          setIsSignatureMode={setIsSignatureMode}
          isSignatureMode={isSignatureMode}
          zoom={zoom}
          setZoom={setZoom}
        />
      </Box>

      {showSignaturePad && (
        <SignatureModal
          setCurrentSignature={setCurrentSignature}
          setShowSignaturePad={setShowSignaturePad}
          setIsSignatureMode={setIsSignatureMode}
          currentSignature={currentSignature}
          setSignatures={setSignatures}
          signatures={signatures}
          signaturePosition={signaturePosition}
        />
      )}
    </CardLayout>
  );
}
