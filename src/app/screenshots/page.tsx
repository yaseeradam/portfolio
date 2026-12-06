import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Camera, ArrowRight, ExternalLink, Folder } from "lucide-react";
import { projectsList } from "@/data/projects";
import ProjectNavbar from "@/components/ProjectNavbar";
import Footer from "@/components/Footer";
import ScreenshotGallery, { type GalleryItem } from "@/components/ScreenshotGallery";

export const metadata: Metadata = {
  title: "Project Screenshots | Yaseer K Adam",
  description:
    "Browse real production screenshots and UI captures from CodeThesis AI, AcademyHub, Global Peak, and AI Integrated Academy.",
};

export default function ScreenshotsPage() {
  const allScreenshots: GalleryItem[] = projectsList.flatMap((project) => {
    const shots =
      project.screenshots && project.screenshots.length > 0
        ? project.screenshots
        : [{ src: project.image, caption: project.title }];
    return shots.map((shot) => ({
      src: shot.src,
      caption: shot.caption,
      projectTitle: project.title,
      projectId: project.id,
    }));
  });

  return (
    <div className="min-h-screen bg-[#000000] text-[#e6ded8] relative overflow-x-hidden selection:bg-orange-500/30 selection:text-orange-300">
      <div className="fixed inset-0 linear-grid pointer-events-none opacity-40 z-0" />
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[650px] h-[340px] bg-[#f97316]/10 blur-[130px] rounded-full pointer-events-none z-0" />

      <ProjectNavbar projectTitle="Screenshots" />

      <main className="relative z-10 pt-28 sm:pt-36 pb-24 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col gap-14">
        {/* Header */}
        <div className="flex flex-col items-start gap-5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16171d] border border-white/10 text-xs font-semibold text-zinc-300 shadow-sm">
            <Camera className="w-3.5 h-3.5 text-[#FBA919]" />
            <span>Production UI Archive</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.06]">
            Project <span className="text-[#FBA919]">Screenshots.</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Real interface captures from live deployments and local builds across AI platforms, biometric school systems, and web portals. Click any screenshot to inspect it full-screen.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="px-5 py-2.5 rounded-full bg-[#111216] border border-white/10 hover:border-amber-500/40 text-xs font-semibold text-white flex items-center gap-2 transition-all"
            >
              <Folder className="w-3.5 h-3.5 text-[#FBA919]" />
              <span>Browse Case Studies</span>
            </Link>
          </div>
        </div>

        {/* Grouped by Project */}
        <div className="flex flex-col gap-16">
          {projectsList.map((project) => {
            const items: GalleryItem[] = (
              project.screenshots && project.screenshots.length > 0
                ? project.screenshots
                : [{ src: project.image, caption: project.title }]
            ).map((s) => ({
              src: s.src,
              caption: s.caption,
              projectTitle: project.title,
              projectId: project.id,
            }));

            return (
              <div
                key={project.id}
                className="p-6 sm:p-8 rounded-3xl bg-[#0c0d12]/70 border border-white/10 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold border ${project.badge.color}`}
                      >
                        {project.badge.label}
                      </span>
                      <span className="text-xs font-mono text-zinc-500">{project.timeline}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                    <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">{project.tagline}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center gap-1.5 transition-all"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3 h-3 text-[#FBA919]" />
                      </a>
                    )}
                    <Link
                      href={`/projects/${project.id}`}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ff6200] to-[#ff7e00] text-white font-bold text-xs flex items-center gap-1.5 shadow-[0_0_16px_rgba(255,98,0,0.3)] transition-all"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <ScreenshotGallery
                  items={items}
                  title="Captured Screens"
                  subtitle={`${items.length} verified ${items.length === 1 ? "screen" : "screens"}`}
                />
              </div>
            );
          })}
        </div>

        {/* Summary footer count */}
        <div className="text-center text-xs font-mono text-zinc-500 pt-4">
          Total archived captures: {allScreenshots.length} screenshots across {projectsList.length} projects
        </div>
      </main>

      <Footer />
    </div>
  );
}
