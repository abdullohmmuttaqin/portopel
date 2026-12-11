"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface PdfThumbnailProps {
  src: string;
}

export default function PdfThumbnail({ src }: PdfThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({
    width: 0,
    height: 0,
  });
  const [pageRatio, setPageRatio] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      setContainerSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const pageWidth =
    pageRatio > 0 && containerSize.width > 0 && containerSize.height > 0
      ? Math.min(containerSize.width, containerSize.height * pageRatio)
      : 0;

  return (
    <div
      ref={containerRef}
      className="flex h-full w-full items-center justify-center overflow-hidden"
    >
      <Document
        file={src}
        onLoadSuccess={async (pdf) => {
          const page = await pdf.getPage(1);
          const viewport = page.getViewport({ scale: 1 });
          setPageRatio(viewport.width / viewport.height);
        }}
        loading={
          <span className="text-xs font-mono text-[#94A3B8]">
            LOADING PDF...
          </span>
        }
        error={
          <span className="text-xs font-mono text-[#94A3B8]">
            PDF PREVIEW UNAVAILABLE
          </span>
        }
        className="flex h-full w-full items-center justify-center overflow-hidden"
      >
        {pageWidth > 0 && (
          <Page
            pageNumber={1}
            width={pageWidth}
            renderTextLayer={false}
            renderAnnotationLayer={false}
          />
        )}
      </Document>
    </div>
  );
}
