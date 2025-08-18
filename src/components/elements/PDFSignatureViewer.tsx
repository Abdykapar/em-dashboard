/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';

const PDFSignatureComponent = () => {
  const [pdfFile, setPdfFile] = useState<any>(null);
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [pageImages, setPageImages] = useState<any[]>([]);
  const [signatures, setSignatures] = useState<any[]>([]);
  const [isSignatureMode, setIsSignatureMode] = useState(false);
  const [showSignaturePad, setShowSignaturePad] = useState(false);
  const [signaturePosition, setSignaturePosition] = useState<{ x: number; y: number; page?: number }>({ x: 0, y: 0 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentSignature, setCurrentSignature] = useState<any[]>([]);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const signatureCanvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleFileUpload = async (event: any) => {
    const file = event.target.files[0];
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
        const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer })
          .promise;
        setPdfDoc(pdf);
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

  const renderAllPages = async (pdf: any) => {
    const images = [];
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const viewport = page.getViewport({ scale: 2 }); // Higher scale for better quality

      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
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

  const handlePageClick = (event: any) => {
    if (!isSignatureMode) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / zoom;
    const y = (event.clientY - rect.top) / zoom;

    setSignaturePosition({ x, y, page: currentPage });
    setShowSignaturePad(true);
  };

  // Signature drawing functions
  const startDrawing = (event: any) => {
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

  const draw = (event: any) => {
    if (!isDrawing) return;

    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (ctx) {
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    setCurrentSignature((prev) => [...prev, { x, y }]);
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

  const clearSignature = () => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setCurrentSignature([]);
  };

  const saveSignature = () => {
    const canvas = signatureCanvasRef.current;
    if (currentSignature.length > 0 && canvas) {
      const signatureDataURL = canvas.toDataURL('image/png');
      const newSignature = {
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
    }
  };

  const removeSignature = (id: any) => {
    setSignatures(signatures.filter((sig) => sig.id !== id));
  };

  const downloadSignedPDF = async () => {
    if (!pdfFile || signatures.length === 0) return;

    setLoading(true);

    try {
      // Load pdf-lib if not already loaded
      await loadPdfLib();

      const { PDFDocument, rgb } = window.PDFLib;

      // Load the original PDF
      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pages = pdfDoc.getPages();

      // Group signatures by page
      const signaturesByPage: any = {};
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
        const { height } = page.getSize();

        for (const signature of pageSignatures as any[]) {
          try {
            // Convert signature to PNG and embed it
            const signatureImageBytes = await fetch(signature.dataURL).then(
              (res) => res.arrayBuffer()
            );
            const signatureImage = await pdfDoc.embedPng(signatureImageBytes);

            // Calculate position (PDF coordinates start from bottom-left)
            const x = signature.x;
            const y = height - signature.y - signature.height;

            page.drawImage(signatureImage, {
              x: x,
              y: y,
              width: signature.width,
              height: signature.height,
            });
          } catch (error) {
            console.error('Error adding signature to page:', error);
          }
        }
      }

      // Save the PDF
      const pdfBytes = await pdfDoc.save();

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
  }, [showSignaturePad]);

  const currentPageImage = pageImages.find(
    (img) => img.pageNumber === currentPage
  );
  const currentPageSignatures = signatures.filter(
    (sig) => sig.page === currentPage
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f9fafb',
        padding: '16px',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            padding: '24px',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '24px',
            }}
          >
            <h1
              style={{
                fontSize: '30px',
                fontWeight: 'bold',
                color: '#1f2937',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                margin: 0,
              }}
            >
              📄 PDF Signature Tool
            </h1>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <input
                ref={fileInputRef}
                type='file'
                accept='.pdf'
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'background-color 0.2s',
                  opacity: loading ? 0.5 : 1,
                }}
                onMouseOver={(e) =>
                  !loading && ((e.target as HTMLElement).style.backgroundColor = '#1d4ed8')
                }
                onMouseOut={(e) =>
                  !loading && ((e.target as HTMLElement).style.backgroundColor = '#2563eb')
                }
              >
                📁 {loading ? 'Loading...' : 'Upload PDF'}
              </button>

              {pdfFile && (
                <>
                  <button
                    onClick={() => setIsSignatureMode(!isSignatureMode)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s',
                      backgroundColor: isSignatureMode ? '#16a34a' : '#e5e7eb',
                      color: isSignatureMode ? 'white' : '#374151',
                    }}
                    onMouseOver={(e) => {
                      (e.target as HTMLElement).style.backgroundColor = isSignatureMode
                        ? '#15803d'
                        : '#d1d5db';
                    }}
                    onMouseOut={(e) => {
                      (e.target as HTMLElement).style.backgroundColor = isSignatureMode
                        ? '#16a34a'
                        : '#e5e7eb';
                    }}
                  >
                    ✏️{' '}
                    {isSignatureMode ? 'Exit Signature Mode' : 'Add Signature'}
                  </button>

                  <button
                    onClick={downloadSignedPDF}
                    disabled={signatures.length === 0 || loading}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor:
                        signatures.length === 0 || loading
                          ? '#9ca3af'
                          : '#7c3aed',
                      color: 'white',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      border: 'none',
                      cursor:
                        signatures.length === 0 || loading
                          ? 'not-allowed'
                          : 'pointer',
                      transition: 'background-color 0.2s',
                    }}
                    onMouseOver={(e) => {
                      if (signatures.length > 0 && !loading) {
                        (e.target as HTMLElement).style.backgroundColor = '#6d28d9';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (signatures.length > 0 && !loading) {
                        (e.target as HTMLElement).style.backgroundColor = '#7c3aed';
                      }
                    }}
                  >
                    💾 {loading ? 'Processing...' : 'Download Signed PDF'}
                  </button>
                </>
              )}
            </div>
          </div>

          {loading && (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <div
                style={{
                  display: 'inline-block',
                  width: '32px',
                  height: '32px',
                  border: '3px solid #f3f4f6',
                  borderTop: '3px solid #2563eb',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                }}
              ></div>
              <p style={{ marginTop: '8px', color: '#6b7280' }}>
                Processing PDF...
              </p>
              <style>
                {`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}
              </style>
            </div>
          )}

          {!pdfFile && !loading ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>📄</div>
              <h2
                style={{
                  fontSize: '20px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '8px',
                }}
              >
                Upload a PDF to get started
              </h2>
              <p
                style={{
                  color: '#6b7280',
                  marginBottom: '24px',
                }}
              >
                Add your signature anywhere on the document and download the
                signed PDF
              </p>
              <button
                onClick={() => fileInputRef.current?.click()}
                style={{
                  backgroundColor: '#2563eb',
                  color: 'white',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                }}
                onMouseOver={(e) =>
                  ((e.target as HTMLElement).style.backgroundColor = '#1d4ed8')
                }
                onMouseOut={(e) => ((e.target as HTMLElement).style.backgroundColor = '#2563eb')}
              >
                📁 Choose PDF File
              </button>
            </div>
          ) : (
            pdfFile &&
            !loading && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                }}
              >
                {/* PDF Controls */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: '#f3f4f6',
                    padding: '16px',
                    borderRadius: '8px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                    }}
                  >
                    <button
                      onClick={() =>
                        setCurrentPage(Math.max(1, currentPage - 1))
                      }
                      disabled={currentPage <= 1}
                      style={{
                        padding: '8px 12px',
                        backgroundColor:
                          currentPage <= 1 ? '#9ca3af' : '#2563eb',
                        color: 'white',
                        borderRadius: '4px',
                        border: 'none',
                        cursor: currentPage <= 1 ? 'not-allowed' : 'pointer',
                      }}
                      onMouseOver={(e) => {
                        if (currentPage > 1)
                          (e.target as HTMLElement).style.backgroundColor = '#1d4ed8';
                      }}
                      onMouseOut={(e) => {
                        if (currentPage > 1)
                          (e.target as HTMLElement).style.backgroundColor = '#2563eb';
                      }}
                    >
                      ← Previous
                    </button>

                    <span
                      style={{
                        fontWeight: '500',
                        color: '#374151',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Page {currentPage} of {totalPages}
                    </span>

                    <button
                      onClick={() =>
                        setCurrentPage(Math.min(totalPages, currentPage + 1))
                      }
                      disabled={currentPage >= totalPages}
                      style={{
                        padding: '8px 12px',
                        backgroundColor:
                          currentPage >= totalPages ? '#9ca3af' : '#2563eb',
                        color: 'white',
                        borderRadius: '4px',
                        border: 'none',
                        cursor:
                          currentPage >= totalPages ? 'not-allowed' : 'pointer',
                      }}
                      onMouseOver={(e) => {
                        if (currentPage < totalPages)
                          (e.target as HTMLElement).style.backgroundColor = '#1d4ed8';
                      }}
                      onMouseOut={(e) => {
                        if (currentPage < totalPages)
                          (e.target as HTMLElement).style.backgroundColor = '#2563eb';
                      }}
                    >
                      Next →
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                    }}
                  >
                    <label
                      style={{
                        color: '#374151',
                        fontWeight: '500',
                      }}
                    >
                      Zoom:
                    </label>
                    <select
                      value={zoom}
                      onChange={(e) => setZoom(parseFloat(e.target.value))}
                      style={{
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '8px',
                        outline: 'none',
                      }}
                    >
                      <option value={0.5}>50%</option>
                      <option value={0.75}>75%</option>
                      <option value={1.0}>100%</option>
                      <option value={1.25}>125%</option>
                      <option value={1.5}>150%</option>
                      <option value={2.0}>200%</option>
                    </select>
                  </div>
                </div>

                {/* PDF Viewer */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div
                    style={{
                      position: 'relative',
                      border: '2px solid #d1d5db',
                      display: 'inline-block',
                      backgroundColor: 'white',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      cursor: isSignatureMode ? 'crosshair' : 'default',
                      transform: `scale(${zoom})`,
                      transformOrigin: 'top center',
                    }}
                    onClick={handlePageClick}
                  >
                    {currentPageImage && (
                      <img
                        src={currentPageImage.dataUrl}
                        alt={`Page ${currentPage}`}
                        style={{
                          display: 'block',
                          maxWidth: '100%',
                          width: currentPageImage.width / 2,
                          height: currentPageImage.height / 2,
                        }}
                      />
                    )}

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
                          style={{
                            position: 'absolute',
                            left: signature.x * zoom,
                            top: signature.y * zoom,
                            width: signature.width * zoom,
                            height: signature.height * zoom,
                            pointerEvents: 'auto',
                          }}
                          onMouseEnter={(e) => {
                            const button =
                              e.currentTarget.querySelector('button');
                            if (button) button.style.opacity = '1';
                          }}
                          onMouseLeave={(e) => {
                            const button =
                              e.currentTarget.querySelector('button');
                            if (button) button.style.opacity = '0';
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
                            }}
                          />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeSignature(signature.id);
                            }}
                            style={{
                              position: 'absolute',
                              top: '-8px',
                              right: '-8px',
                              backgroundColor: '#ef4444',
                              color: 'white',
                              borderRadius: '50%',
                              width: '24px',
                              height: '24px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              opacity: '0',
                              transition: 'opacity 0.2s',
                              fontSize: '12px',
                              border: 'none',
                              cursor: 'pointer',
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
                            top: '16px',
                            left: '16px',
                            backgroundColor: '#2563eb',
                            color: 'white',
                            padding: '8px 16px',
                            borderRadius: '8px',
                            fontSize: '14px',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                          }}
                        >
                          ✏️ Click anywhere to add signature
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Signatures Summary */}
                {signatures.length > 0 && (
                  <div
                    style={{
                      backgroundColor: '#eff6ff',
                      border: '1px solid #bfdbfe',
                      borderRadius: '8px',
                      padding: '16px',
                    }}
                  >
                    <h3
                      style={{
                        fontWeight: '600',
                        color: '#1e40af',
                        marginBottom: '8px',
                      }}
                    >
                      📝 Signatures Added: {signatures.length}
                    </h3>
                    <div
                      style={{
                        fontSize: '14px',
                        color: '#1d4ed8',
                      }}
                    >
                      {Object.entries(
                        signatures.reduce((acc: any, sig) => {
                          acc[sig.page] = (acc[sig.page] || 0) + 1;
                          return acc;
                        }, {})
                      ).map(([page, count]) => (
                        <span key={page} style={{ marginRight: '16px' }}>
                          Page {page}: {count as number} signature{(count as number) > 1 ? 's' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Signature Pad Modal */}
                {showSignaturePad && (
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
                      zIndex: 50,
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
                        ✏️ Create Your Signature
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
                        <strong>💡 Tip:</strong> Draw your signature clearly
                        using your mouse or touchpad. This will be permanently
                        added to your PDF document.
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
                          🗑️ Clear
                        </button>

                        <div
                          style={{
                            display: 'flex',
                            gap: '12px',
                          }}
                        >
                          <button
                            onClick={() => {
                              setShowSignaturePad(false);
                              setIsSignatureMode(false);
                              clearSignature();
                            }}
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
                            Cancel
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
                                currentSignature.length === 0
                                  ? '#9ca3af'
                                  : '#16a34a',
                              color: 'white',
                              borderRadius: '8px',
                              border: 'none',
                              cursor:
                                currentSignature.length === 0
                                  ? 'not-allowed'
                                  : 'pointer',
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
                            💾 Add to PDF
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default PDFSignatureComponent;
