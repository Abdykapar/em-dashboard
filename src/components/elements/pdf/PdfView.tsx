"use client";

import React, { useEffect, useRef, useState } from "react";

interface SignatureType {
  id: number;
  dataURL: string;
  x: number;
  y: number;
  page: number;
  width: number;
  height: number;
}

interface ImageType {
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
}

interface PdfViewProps {
  signatures: SignatureType[];
  pdfFile: File | null;
  currentPage: number;
  pageImages: ImageType[];
}

export default function PdfView({
  signatures,
  pdfFile,
  currentPage,
  pageImages,
  isSignatureMode,
  setSignaturePosition,
  setShowSignaturePad,
  setSignatures,
  signatureCanvasRef,
  showSignaturePad,
}: PdfViewProps) {
  const [zoom, setZoom] = useState(1);

  const canvasRef = useRef(null);

  const fileInputRef = useRef(null);

  // Load PDF.js from CDN
  useEffect(() => {
    const loadPdfJs = async () => {
      if (!window.pdfjsLib) {
        const script = document.createElement("script");
        script.src =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
        script.onload = () => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        };
        document.head.appendChild(script);
      }
    };
    loadPdfJs();
  }, []);

  const handlePageClick = (event) => {
    if (!isSignatureMode) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / zoom;
    const y = (event.clientY - rect.top) / zoom;

    setSignaturePosition({ x, y, page: currentPage });
    setShowSignaturePad(true);
  };

  const removeSignature = (id) => {
    setSignatures(signatures.filter((sig) => sig.id !== id));
  };

  // Initialize signature canvas
  useEffect(() => {
    if (signatureCanvasRef?.current) {
      const canvas = signatureCanvasRef.current;
      const ctx = canvas.getContext("2d");
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }
  }, [showSignaturePad]);

  const currentPageImage = pageImages.find(
    (img) => img.pageNumber === currentPage
  );
  const currentPageSignatures = signatures.filter(
    (sig) => sig.page === currentPage
  );
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div
        style={{
          position: "relative",
          border: "2px solid #d1d5db",
          display: "inline-block",
          backgroundColor: "white",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
          cursor: isSignatureMode ? "crosshair" : "default",
          transform: `scale(${zoom})`,
          transformOrigin: "top center",
        }}
        onClick={handlePageClick}
      >
        {currentPageImage && (
          <img
            src={currentPageImage.dataUrl}
            alt={`Page ${currentPage}`}
            style={{
              display: "block",
              maxWidth: "100%",
              width: currentPageImage.width / 2,
              height: currentPageImage.height / 2,
            }}
          />
        )}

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
              style={{
                position: "absolute",
                left: signature.x * zoom,
                top: signature.y * zoom,
                width: signature.width * zoom,
                height: signature.height * zoom,
                pointerEvents: "auto",
              }}
              onMouseEnter={(e) => {
                const button = e.currentTarget.querySelector("button");
                if (button) button.style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                const button = e.currentTarget.querySelector("button");
                if (button) button.style.opacity = "0";
              }}
            >
              <img
                src={signature.dataURL}
                alt='Signature'
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
                }}
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeSignature(signature.id);
                }}
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  backgroundColor: "#ef4444",
                  color: "white",
                  borderRadius: "50%",
                  width: "24px",
                  height: "24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: "0",
                  transition: "opacity 0.2s",
                  fontSize: "12px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Signature Mode Overlay */}
        {isSignatureMode && (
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
                top: "16px",
                left: "16px",
                backgroundColor: "#2563eb",
                color: "white",
                padding: "8px 16px",
                borderRadius: "8px",
                fontSize: "14px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
            >
              ✏️ Click anywhere to add signature
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
