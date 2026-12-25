import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { schoolConfig } from "@/config/school.config";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Explore campus life, classrooms, sciences, sports, and community photos from ${schoolConfig.name} in ${schoolConfig.location}.`,
};

export default function GalleryPage() {
  return (
    <>
      <Navbar school={schoolConfig} />
      <main id="main-content">
        <PageHero
          school={schoolConfig}
          eyebrow="Campus Life"
          title="Gallery"
          description="Explore spaces, learning moments, faith formation, sports, and community life across our school."
        >
          <Link
            href="/admissions"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-md transition-colors hover:bg-surface"
          >
            <span>Apply Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </PageHero>

        <section className="bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <GalleryGrid
              items={schoolConfig.gallery}
              showFilters
              columnsClassName="sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            />
          </div>
        </section>
      </main>
      <Footer school={schoolConfig} />
      <WhatsAppButton school={schoolConfig} />
    </>
  );
}
