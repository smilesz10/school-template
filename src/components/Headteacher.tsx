import { Quote } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { SchoolImage } from "./SchoolImage";

interface HeadteacherProps {
  school: SchoolConfig;
}

export function Headteacher({ school }: HeadteacherProps) {
  const { headteacher } = school;

  return (
    <section
      id="headteacher"
      className="border-t border-line bg-primary-deeper py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Portrait */}
          <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:mx-0 lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-xl border border-white/20 bg-accent/25"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/20 bg-primary shadow-xl">
                <SchoolImage
                  src={headteacher.photo}
                  alt={headteacher.photoAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 33vw"
                  className="object-cover object-top"
                  fallbackLabel={headteacher.name}
                />
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              <span className="h-px w-6 bg-accent-light" aria-hidden="true" />
              Message from the Headteacher
            </p>

            <Quote
              className="mt-5 h-10 w-10 text-accent-light/90"
              aria-hidden="true"
            />

            <div className="mt-4 space-y-4 font-serif text-lg leading-relaxed text-white/95 sm:text-xl">
              {headteacher.message.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/20 pt-6">
              <p className="font-serif text-xl font-semibold text-white">
                {headteacher.name}
              </p>
              <p className="mt-0.5 text-sm text-white/75">
                {headteacher.title}, {school.shortName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
