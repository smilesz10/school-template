import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { SchoolImage } from "./SchoolImage";

interface PageHeroProps {
  school: SchoolConfig;
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

/**
 * Reusable sub-page hero banner driven entirely by schoolConfig theme & heroImage.
 */
export function PageHero({
  school,
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-primary-deeper py-16 text-white sm:py-24">
      <div className="absolute inset-0 -z-20">
        <SchoolImage
          src={school.heroImage}
          alt={school.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          fallbackLabel={school.name}
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-deeper/95 via-primary-dark/88 to-accent/70"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <p className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
          <span className="h-px w-6 bg-accent-light" aria-hidden="true" />
          {eyebrow}
        </p>

        <h1 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          {title}
        </h1>

        <p className="mt-3 font-serif text-lg italic text-white/95 sm:text-xl">
          &ldquo;{school.motto}&rdquo;
        </p>

        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {description}
          </p>
        ) : null}

        {children ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            {children}
          </div>
        ) : null}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 flex h-1.5"
      >
        <div className="w-2/3 bg-primary" />
        <div className="w-1/3 bg-accent" />
      </div>
    </section>
  );
}
