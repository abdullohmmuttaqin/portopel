"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Calendar, ChevronLeft, ChevronRight, FileText, X } from "lucide-react";
import dynamic from "next/dynamic";

const PdfThumbnail = dynamic(() => import("./PdfThumbnail"), {
  ssr: false,
  loading: () => <FileText className="w-12 h-12 text-[#39FF88] opacity-70" />,
});

interface EvidenceItem {
  title: string;
  src: string;
  type: "image" | "pdf";
}

interface ExperienceItem {
  role: string;
  organization: string;
  category: string;
  period: string;
  description: string;
  skills: string[];
  evidence?: {
    certificates?: EvidenceItem[];
    documentation?: EvidenceItem[];
  };
}

function EvidenceCarousel({ items }: { items: EvidenceItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<EvidenceItem | null>(null);

  const hasMultipleItems = items.length > 1;

  const currentItem = items[activeIndex];

  const navigate = (direction: "prev" | "next") => {
    setActiveIndex((current) =>
      direction === "next"
        ? (current + 1) % items.length
        : (current - 1 + items.length) % items.length,
    );
  };

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedItem]);

  if (items.length === 0) return null;

  return (
    <>
      <div className="min-w-0 space-y-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-[#0B132B]">
          {/* Preview Image / PDF */}
          {currentItem.type === "image" ? (
            <div className="absolute inset-0">
              <Image
                src={currentItem.src}
                alt={currentItem.title}
                fill
                sizes="(max-width: 640px) 100vw, 400px"
                className="object-cover"
              />
              <div className="absolute inset-0 z-[1] bg-[#0B132B]/60 pointer-events-none" />
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#0B132B]">
              <PdfThumbnail src={currentItem.src} />
              <div className="absolute inset-0 z-[1] bg-[#0B132B]/60 pointer-events-none" />
            </div>
          )}

          {/* Open Preview */}
          <button
            type="button"
            onClick={() => setSelectedItem(currentItem)}
            aria-label={`Preview ${currentItem.title}`}
            className="absolute inset-0 z-10 cursor-zoom-in"
          />

          {/* Previous Button */}
          {hasMultipleItems && (
            <button
              type="button"
              onClick={() => navigate("prev")}
              aria-label="Previous evidence"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-[#0B132B]/75 text-white border border-white/20 backdrop-blur-sm hover:bg-[#39FF88] hover:text-[#0B132B] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Next Button */}
          {hasMultipleItems && (
            <button
              type="button"
              onClick={() => navigate("next")}
              aria-label="Next evidence"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-[#0B132B]/75 text-white border border-white/20 backdrop-blur-sm hover:bg-[#39FF88] hover:text-[#0B132B] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Slide Indicator */}
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-[#0B132B]/80 text-white text-[10px] font-mono backdrop-blur-sm pointer-events-none">
            {activeIndex + 1} / {items.length}
          </span>
        </div>

        <p className="text-[10px] text-[#94A3B8] leading-relaxed truncate">
          {currentItem.title}
        </p>
      </div>

      {/* Preview Popup */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setSelectedItem(null)}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm cursor-default"
          />

          {/* Popup Content */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            className="relative z-10 w-full max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-[#1C2541] shadow-2xl"
          >
            {/* Popup Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <p className="text-xs sm:text-sm text-white font-medium truncate">
                {selectedItem.title}
              </p>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close popup"
                className="shrink-0 p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full Image / PDF */}
            <div className="relative w-full h-[70vh] bg-[#0B132B]">
              {selectedItem.type === "image" ? (
                <>
                  <Image
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </>
              ) : (
                <iframe
                  src={selectedItem.src}
                  title={selectedItem.title}
                  className="w-full h-full border-0"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const experiences: ExperienceItem[] = [
  {
    role: "Social Media & Content Design Contributor",
    organization: "Xeranet Solutions Technology",
    category: "Practical Experience",
    period: "June 2026 – Present",
    description:
      "Manage the company's social media content and create visual designs for its digital communication.",
    skills: ["Social Media Management", "Content Design"],
    evidence: {
      certificates: [],
      documentation: [
        {
          title: "Xeranet Documentation",
          src: "/images/experience/xeranet/xeranet-documentation-1.webp",
          type: "image",
        },
      ],
    },
  },
  {
    role: "Technical Training Participant",
    organization: "Dicoding",
    category: "Training",
    period: "August – September 2026",
    description:
      "Completed technical training courses covering spec-driven application development using Kiro and end-to-end data science workflows using Microsoft Fabric, including application specification, implementation, data exploration, preprocessing, machine learning model training, and batch prediction.",
    skills: [
      "Spec-Driven Development",
      "Kiro",
      "Microsoft Fabric",
      "Data Science",
      "Machine Learning",
    ],
    evidence: {
      certificates: [
        {
          title: "Spec-Driven Development dengan Kiro",
          src: "/documents/experience/dicoding/dicoding-certificate-1.pdf",
          type: "pdf",
        },
        {
          title: "Belajar Penerapan Data Science dengan Microsoft Fabric",
          src: "/documents/experience/dicoding/dicoding-certificate-2.pdf",
          type: "pdf",
        },
      ],
      documentation: [],
    },
  },
  {
    role: "Administrative & Digital Specialist (Librarian)",
    organization:
      "Dar Al Hikmah Public Library - Al Ihya 'Ulumaddin Boarding School",
    category: "Organization",
    period: "June 2024 – February 2025",
    description:
      "Managed library administration and digital collection records using SLiMS, including book classification and inventory data entry. Also handled administrative correspondence and supported organizational activities.",
    skills: [
      "SLiMS",
      "Library Administration",
      "Data Management",
      "Administrative Support",
    ],
    evidence: {
      certificates: [],
      documentation: [
        {
          title: "Library Documentation",
          src: "/images/experience/library/library-documentation-1.webp",
          type: "image",
        },
      ],
    },
  },
  {
    role: "Graphic Design Trainee",
    organization: "BLK Komunitas PP. Al Ihya 'Ulumaddin Ya BAKII Kesugihan",
    category: "Training",
    period: "September 1 – October 5, 2022",
    description:
      "Completed a 240-hour graphic design training program covering design software operation, design principles, design brief application, and visual communication. Successfully completed the program and passed the listed competency units.",
    skills: [
      "Graphic Design",
      "Design Software",
      "Design Principles",
      "Design Brief",
    ],
    evidence: {
      certificates: [
        {
          title: "Graphic Design Training Certificate",
          src: "/documents/experience/blk/blk-certificate-1.pdf",
          type: "pdf",
        },
      ],
      documentation: [
        {
          title: "Graphic Design Training Documentation",
          src: "/images/experience/blk/blk-documentation-1.webp",
          type: "image",
        },
      ],
    },
  },
];

export default function Experience() {
  const [isInView, setIsInView] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;

      const rect = timelineRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const startPoint = windowHeight * 0.7;
      const totalHeight = rect.height;

      const currentPosition = startPoint - rect.top;
      const progress = (currentPosition / totalHeight) * 100;

      const clampedProgress = Math.min(Math.max(progress, 0), 100);
      setScrollProgress(clampedProgress);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    const resizeObserver = new ResizeObserver(handleScroll);

    if (timelineRef.current) {
      resizeObserver.observe(timelineRef.current);
    }

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-20 px-6 bg-[#0B132B] border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-2">
          <p className="font-mono text-sm text-[#39FF88] uppercase tracking-wider">
            {"// MY JOURNEY"}
          </p>

          <h2 className="relative inline-block font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-white pb-2">
            Background & Activities
            <span
              className={`absolute bottom-0 left-0 h-[3px] bg-[#39FF88] transition-all duration-500 ease-out shadow-[0_0_12px_#39FF88] ${
                isInView ? "w-full opacity-100" : "w-0 opacity-0"
              }`}
            />
          </h2>
        </div>

        {/* Timeline Container */}
        <div
          ref={timelineRef}
          className="relative ml-3 md:ml-6 space-y-8 pl-6 md:pl-8"
        >
          <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-white/10" />

          <div
            className="absolute left-0 top-2 w-[2px] bg-[#39FF88] shadow-[0_0_10px_#39FF88] transition-all duration-75 ease-out"
            style={{ height: `${scrollProgress}%` }}
          />

          {experiences.map((exp, index) => {
            const certificates = exp.evidence?.certificates ?? [];
            const documentation = exp.evidence?.documentation ?? [];
            const hasEvidence =
              certificates.length > 0 || documentation.length > 0;
            const hasBothCategories =
              certificates.length > 0 && documentation.length > 0;

            return (
              <div key={index} className="relative group">
                <div
                  className={`absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                    scrollProgress >
                    (index / (experiences.length - 1 || 1)) * 80
                      ? "bg-[#39FF88] border-[#39FF88] scale-110 shadow-[0_0_10px_#39FF88]"
                      : "bg-[#1C2541] border-[#39FF88]/40"
                  }`}
                />

                <div className="p-6 rounded-2xl bg-[#1C2541] border border-white/5 hover:border-[#39FF88]/30 active:scale-[0.98] transition-all duration-150 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-mono text-lg font-bold text-white">
                      {exp.role}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#39FF88] bg-[#39FF88]/10 px-3 py-1 rounded-full w-fit">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-sm font-medium text-[#94A3B8]">
                    {exp.organization}
                  </p>

                  {/* Category Badge */}
                  <div>
                    <span className="inline-flex items-center text-xs font-mono px-2.5 py-1 rounded-md bg-[#39FF88]/10 text-[#39FF88] border border-[#39FF88]/20">
                      {exp.category}
                    </span>
                  </div>

                  <p className="text-sm text-[#94A3B8]/80 leading-relaxed font-sans">
                    {exp.description}
                  </p>

                  {hasEvidence && (
                    <div className="space-y-3 pt-2">
                      <p className="font-mono text-xs font-bold text-[#39FF88] uppercase tracking-wider">
                        Supporting Evidence
                      </p>

                      <div
                        className={`grid gap-3 ${
                          hasBothCategories
                            ? "grid-cols-1 sm:grid-cols-2"
                            : "grid-cols-1"
                        }`}
                      >
                        {certificates.length > 0 && (
                          <EvidenceCarousel items={certificates} />
                        )}

                        {documentation.length > 0 && (
                          <EvidenceCarousel items={documentation} />
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#0B132B] text-[#94A3B8] border border-white/5 active:scale-95 transition-transform duration-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
