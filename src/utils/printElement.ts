import React from "react";
import { renderToString } from "react-dom/server";

export default function printElement(Component: React.ReactNode) {
  const printWindow = window.open("", "_blank", "width=900,height=700");
  if (!printWindow) return;

  // 1) Build the HTML shell
  printWindow.document.open();
  printWindow.document.write(`
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Печать заявки</title>
          <style>
  
            body {
              margin: 24px;
              font-family: "Gilroy", Arial, sans-serif;
              color: #111827;
            }
            pre {
              margin: 0;
              white-space: pre-wrap;
              word-break: break-word;
              line-height: 1.5;
              font-size: 14px;
            }
  
            @media print {
              body { margin: 0; }
            }
          </style>
        </head>
        <body>
          <div id="print-content"></div>
        </body>
      </html>
    `);
  printWindow.document.close();

  // 2) Render React -> HTML string and inject as HTML (not textContent)
  const html = renderToString(Component);
  const contentNode = printWindow.document.getElementById("print-content");
  if (contentNode) contentNode.innerHTML = html;

  // 3) Print after the window is ready (and fonts have a chance to load)
  const doPrint = () => {
    printWindow.focus();
    printWindow.print();
  };

  // Close after printing
  printWindow.onafterprint = () => printWindow.close();

  // If supported, wait for fonts; otherwise just print on load
  printWindow.onload = async () => {
    try {
      await printWindow.document.fonts?.ready;
    } catch {}
    doPrint();
  };
}
