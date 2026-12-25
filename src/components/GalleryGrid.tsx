"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { SchoolGalleryItem } from "@/config/school.config";
import { SchoolImage } from "./SchoolImage";

interface GalleryGridProps {
  items: SchoolGalleryItem[];
  /** Show interactive category filter pills derived from item categories. */
  showFilters?: boolean;
  /** Optional desktop column class override. */
  columnsClassName?: string;
}

/**
 * Shared gallery photo grid with an accessible lightbox modal supporting
 * prev/next buttons and keyboard navigation (ArrowLeft, ArrowRight, Escape).
 */
export function GalleryGrid({
  items,
  showFilters = false,
  columnsClassName = "sm:grid-cols-2 lg:grid-cols-4",
}: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All", ...unique];
  }, [items]);

  const visibleItems = useMemo(() => {
    if (!showFilters || selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory, showFilters]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visibleItems.length]);

  const activeItem =
    activeIndex !== null && visibleItems[activeIndex]
      ? visibleItems[activeIndex]
      : null;

  return (
    <div>
      {showFilters && categories.length > 2 ? (
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                aria-pressed={isActive}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "bg-primary text-white shadow-xs"
                    : "border border-line bg-surface text-ink/80 hover:border-primary/40 hover:text-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className={`grid gap-5 ${columnsClassName}`}>
        {visibleItems.map((item, index) => (
          <button
            key={`${item.src}-${item.caption}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View photo: ${item.caption}`}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <SchoolImage
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                fallbackLabel={item.caption}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/30"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
            </div>
            <div className="p-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                {item.category}
              </span>
              <p className="mt-1 font-serif text-base font-semibold text-ink">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-primary-deeper">
              <SchoolImage
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
                fallbackLabel={activeItem.caption}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line bg-background px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {activeItem.category}
                </p>
                <p className="font-serif text-lg font-semibold text-ink">
                  {activeItem.caption}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink hover:bg-surface"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="min-w-[3rem] text-center text-xs font-medium text-muted">
                  {activeIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % visibleItems.length)
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink hover:bg-surface"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
