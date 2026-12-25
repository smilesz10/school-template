import { CheckCircle2 } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { SchoolIcon } from "./SchoolIcon";
import { SchoolImage } from "./SchoolImage";
import { SectionHeading } from "./SectionHeading";

interface AcademicsProps {
  school: SchoolConfig;
}

export function Academics({ school }: AcademicsProps) {
  const { academics, coCurricular } = school;

  return (
    <section id="academics" className="border-t border-line bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academics"
          heading="Structured Learning for Every Stage"
          description="Balanced classroom instruction, practical inquiry, and mentorship built to help students discover their strengths and pursue excellence."
          align="center"
        />

        {/* Academic program cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
          {academics.map((program) => (
            <article
              key={program.title}
              className="flex flex-col rounded-xl border border-line bg-background p-7 shadow-xs transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <SchoolIcon name={program.icon} className="h-6 w-6" />
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {program.level}
              </p>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink">
                {program.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {program.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-line">
                {program.subjects.map((subject) => (
                  <li
                    key={subject}
                    className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-ink/85"
                  >
                    {subject}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Co-curricular & sports spotlight */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-background shadow-sm lg:grid lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full lg:col-span-5 lg:aspect-auto lg:min-h-[320px]">
            <SchoolImage
              src={coCurricular.image}
              alt={coCurricular.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
              fallbackLabel={coCurricular.title}
            />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {coCurricular.eyebrow}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              {coCurricular.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {coCurricular.description}
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-1">
              {coCurricular.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
