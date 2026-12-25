import { CheckCircle2 } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { SchoolImage } from "./SchoolImage";
import { SectionHeading } from "./SectionHeading";

interface AboutProps {
  school: SchoolConfig;
}

export function About({ school }: AboutProps) {
  const { about } = school;

  return (
    <section id="about" className="bg-background py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Image column */}
        <div className="relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 hidden h-32 w-32 rounded-lg bg-accent-soft sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 hidden h-28 w-28 rounded-lg bg-primary-soft sm:block"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-line shadow-md">
            <SchoolImage
              src={about.image}
              alt={about.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              fallbackLabel={about.heading}
            />
          </div>

          {/* Motto plaque */}
          <div className="relative mt-4 inline-flex items-center gap-3 rounded-lg border-l-4 border-accent bg-primary px-5 py-3 text-white shadow-md sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                School Motto
              </p>
              <p className="font-serif text-sm font-semibold italic sm:text-base">
                &ldquo;{school.motto}&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Copy column */}
        <div className="lg:col-span-6">
          <SectionHeading eyebrow={about.eyebrow} heading={about.heading} />

          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-1">
            {about.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-ink sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
