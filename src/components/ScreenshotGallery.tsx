"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2, Camera } from "lucide-react";

export interface GalleryItem {
  src: string;
  caption: string;
  projectTitle?: string;
  projectId?: string;
}

export default function ScreenshotGallery({
  items,
  title = "Screenshots & UI Gallery",
  subtitle = "Real captured interfaces from local & production deployments.",
}: {
  items: GalleryItem[];
  title?: string;
  subtitle?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  }, [items.length]);
  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close, prev, next]);

  if (!items || items.length === 0) return null;

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#FBA919]">
            <Camera className="w-4 h-4" />
            <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400">{subtitle}</p>
        </div>
        <span className="text-xs font-mono text-zinc-500">
          {items.length} {items.length === 1 ? "Screenshot" : "Screenshots"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, idx) => (
          <button
            key={`${item.src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="text-left rounded-2xl bg-[#0c0d12] border border-white/10 hover:border-amber-500/40 overflow-hidden shadow-xl transition-all group cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <div className="px-4 py-2.5 bg-[#0a0a0f] border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              {item.projectTitle && (
                <span className="text-[11px] font-mono text-zinc-400 truncate max-w-[200px]">
                  {item.projectTitle}
                </span>
              )}
              <Maximize2 className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#FBA919] transition-colors" />
            </div>

            <div className="relative w-full aspect-[16/10] bg-[#050608] overflow-hidden">
              <Image
                src={item.src}
                alt={item.caption}
                fill
                className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>

            <div className="px-4 py-3 border-t border-white/5 bg-[#0c0d12]">
              <p className="text-xs text-zinc-300 font-medium line-clamp-2">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={close}
        >
          <div
            className="relative w-full max-w-6xl bg-[#0c0d12] border border-white/15 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#0a0a0f] border-b border-white/10 flex items-center justify-between gap-4">
              <div className="min-w-0">
                {activeItem.projectTitle && (
                  <span className="text-[11px] font-mono text-[#FBA919] uppercase tracking-wider block">
                    {activeItem.projectTitle}
                  </span>
                )}
                <p className="text-xs sm:text-sm font-semibold text-white truncate">
                  {activeItem.caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-zinc-500 mr-2">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={close}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                  aria-label="Close lightbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative w-full h-[65vh] sm:h-[75vh] bg-[#050608]">
              <Image
                src={activeItem.src}
                alt={activeItem.caption}
                fill
                className="object-contain"
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 border border-white/15 text-white hover:border-amber-500/50 transition-all"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 border border-white/15 text-white hover:border-amber-500/50 transition-all"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
