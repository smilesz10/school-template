import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { buildWhatsAppUrl } from "@/lib/format";
import { SchoolImage } from "./SchoolImage";

interface HeroProps {
  school: SchoolConfig;
}

export function Hero({ school }: HeroProps) {
  const whatsappUrl = buildWhatsAppUrl(school.whatsapp, school.whatsappMessage);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-primary-deeper"
    >
      {/* Background campus image */}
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

      {/* Editorial gradient overlay for strong contrast and maroon/green identity */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-deeper/95 via-primary-dark/85 to-accent/65"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-black/45 to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          {/* Founding type badge */}
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-white backdrop-blur-xs">
            <span>{school.type}</span>
            <span className="h-1 w-1 rounded-full bg-white/60" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 text-white/90">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {school.location}
            </span>
          </div>

          {/* Single semantic <h1> for the page */}
          <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {school.name}
          </h1>

          {/* Official Motto */}
          <p className="mt-5 flex items-center gap-3 font-serif text-xl italic text-white/95 sm:text-2xl">
            <span className="h-0.5 w-8 bg-accent-light" aria-hidden="true" />
            <span>&ldquo;{school.motto}&rdquo;</span>
          </p>

          {/* Supporting copy */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {school.heroSummary}
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-md transition-colors hover:bg-surface"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-accent-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle decorative accent bar along the bottom edge */}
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
