"use client";

import { useState, useEffect, useRef } from "react";
import { ExternalLink, Smartphone, Globe, Server } from "lucide-react";
import Image from "next/image";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function FigmaIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
      <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
      <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
      <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
      <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    </svg>
  );
}

// Interface pendukung untuk project data
interface ProjectItem {
  id: string;
  title: string;
  categoryBadge: string;
  icon: React.ElementType;
  description: string;
  keyFeatures: string[];
  techStack: string[];
  githubUrl?: string;
  figmaUrl?: string;
  demoUrl?: string;
  image?: string;
}

// Data Proyek Asli Abdullah dengan Path Gambar
const projectsData: ProjectItem[] = [
  {
    id: "artomoro-craft",
    title: "Artomoro Craft - Bouquet Catalog & Ordering Platform",
    categoryBadge: "Web Application",
    icon: Globe,
    description:
      "A bouquet catalog and ordering web application featuring product discovery, custom orders via WhatsApp, and an admin dashboard for managing products and categories.",
    keyFeatures: [
      "Product catalog with search and price/category filters",
      "Product details with quantity and price calculation",
      "Custom bouquet orders via WhatsApp",
      "Admin product and category management",
      "Admin authentication and session management",
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "Tailwind CSS v4",
    ],
    githubUrl: "https://github.com/abdullohmmuttaqin/artomorocraft",
    image: "/projects/artomorocraft.png",
  },
  {
    id: "showroom-app",
    title: "ShowroomApp2 - Mobile Accounting System",
    categoryBadge: "Mobile Application",
    icon: Smartphone,

    description:
      "A mobile showroom management application for handling vehicle inventory, sales transactions, customer receivables, and financial reporting, supported by role-based authentication.",

    keyFeatures: [
      "Vehicle inventory management with search and photo uploads",
      "Sales transactions with down payment and settlement tracking",
      "Customer receivables and payment history",
      "Monthly financial reports and PDF receipt generation",
      "Multi-role authentication and operational dashboard",
    ],

    techStack: ["React Native", "Expo", "JavaScript", "Supabase"],

    githubUrl: "https://github.com/abdullohmmuttaqin/ShowroomApp2",
    image: "/projects/showroomapp.png",
  },

  {
    id: "api-anti-mangkrak",
    title: "API Anti Mangkrak - Project Management API",
    categoryBadge: "Backend Development",
    icon: Server,
    description:
      "A project management REST API built with MVC architecture, featuring project data management, search and filtering, status statistics, and JWT-based authentication.",
    keyFeatures: [
      "Project CRUD operations with input validation",
      "Search, filtering, and pagination",
      "Project status statistics using MongoDB aggregation",
      "JWT-based admin authentication",
      "Centralized error handling",
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Joi"],
    githubUrl: "https://github.com/abdullohmmuttaqin/api-anti-mangkrak",
  },
];

export default function ProjectGrid() {
  const [isInView, setIsInView] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;

    if (!heading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.5 },
    );

    observer.observe(heading);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      className="py-20 px-6 bg-[#0B132B]/80 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-sm text-[#39FF88] uppercase tracking-wider">
              {"// FEATURED WORK"}
            </p>

            <h2
              ref={headingRef}
              className="relative inline-block font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-white pb-2"
            >
              Projects & Case Studies
              <span
                className={`absolute bottom-0 left-0 h-[3px] bg-[#39FF88] transition-all duration-500 ease-out shadow-[0_0_12px_#39FF88] ${
                  isInView ? "w-full opacity-100" : "w-0 opacity-0"
                }`}
              />
            </h2>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
          {projectsData.map((project) => {
            const IconComponent = project.icon;
            return (
              <div
                key={project.id}
                className="group rounded-2xl bg-[#1C2541] border border-white/5 hover:border-[#39FF88]/40 active:scale-[0.98] transition-all duration-150 overflow-hidden flex flex-col justify-between hover:shadow-[0_0_30px_rgba(57,255,136,0.1)]"
              >
                {/* Top Image Box */}
                <div className="relative w-full h-56 bg-[#0B132B] overflow-hidden border-b border-white/5">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1200px) 50vw, 560px"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1C2541] to-[#0B132B] text-[#94A3B8]">
                      <IconComponent className="w-16 h-16 opacity-20 text-[#39FF88]" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C2541] via-transparent to-black/30 pointer-events-none" />

                  {/* Badge Top Left */}
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B132B]/80 backdrop-blur-md border border-white/10 text-xs font-mono text-[#39FF88] z-10">
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{project.categoryBadge}</span>
                  </div>

                  {/* Quick Action Links Top Right */}
                  <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                    {project.figmaUrl && (
                      <a
                        href={project.figmaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-[#0B132B]/80 backdrop-blur-md text-[#94A3B8] hover:text-[#39FF88] border border-white/10 active:scale-90 transition-transform"
                        aria-label="Figma Prototype"
                      >
                        <FigmaIcon className="w-4 h-4" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-[#0B132B]/80 backdrop-blur-md text-[#94A3B8] hover:text-[#39FF88] border border-white/10 active:scale-90 transition-transform"
                        aria-label="GitHub Repo"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}

                    {project.demoUrl && project.demoUrl !== "#" && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-[#0B132B]/80 backdrop-blur-md text-[#94A3B8] hover:text-[#39FF88] border border-white/10 active:scale-90 transition-transform"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="font-mono text-xl font-bold text-white group-hover:text-[#39FF88] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed font-sans">
                      {project.description}
                    </p>

                    <div className="pt-2 space-y-2">
                      <p className="font-mono text-xs font-bold text-[#39FF88] uppercase tracking-wider">
                        Key Features:
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#94A3B8] font-sans">
                        {project.keyFeatures.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#39FF88] font-bold">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs font-mono px-3 py-1 rounded-lg bg-[#0B132B] text-[#94A3B8] border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center pt-4">
          <a
            href="https://github.com/abdullohmmuttaqin"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#39FF88]/40 text-[#39FF88] font-mono text-sm hover:bg-[#39FF88] hover:text-[#0B132B] transition-all duration-200"
          >
            Explore More on GitHub
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
