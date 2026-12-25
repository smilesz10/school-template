import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { GalleryGrid } from "./GalleryGrid";
import { SectionHeading } from "./SectionHeading";

interface GalleryProps {
  school: SchoolConfig;
}

const HOME_GALLERY_PREVIEW_COUNT = 4;

/**
 * Home page gallery preview showing the first 4 configured photos
 * with a link to the full /gallery page.
 */
export function Gallery({ school }: GalleryProps) {
  const previewItems = school.gallery.slice(0, HOME_GALLERY_PREVIEW_COUNT);

  return (
    <section
      id="gallery"
      className="border-t border-line bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Campus Life"
          heading="A Glimpse Into Our School"
          description="Moments from classrooms, laboratories, assemblies, and student life across our campus."
          align="center"
        />

        <div className="mt-14">
          <GalleryGrid items={previewItems} />
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-md border border-primary bg-background px-6 py-3 text-sm font-semibold text-primary shadow-xs transition-colors hover:bg-primary hover:text-white"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
