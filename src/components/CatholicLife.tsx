import { CheckCircle2 } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { SchoolIcon } from "./SchoolIcon";
import { SchoolImage } from "./SchoolImage";
import { SectionHeading } from "./SectionHeading";

interface CatholicLifeProps {
  school: SchoolConfig;
}

/**
 * Faith, ethos, and core values section.
 * All headings, copy, image, and value cards come from school.config.ts,
 * so the same component works seamlessly for Catholic, other faith-based, or secular schools.
 */
export function CatholicLife({ school }: CatholicLifeProps) {
  const { faithLife, values } = school;

  return (
    <section
      id="catholic-life"
      className="border-t border-line bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top split: faith narrative + chapel image */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={faithLife.eyebrow}
              heading={faithLife.heading}
              description={faithLife.description}
            />
            <ul className="mt-8 space-y-3">
              {faithLife.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-ink sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-line shadow-md">
              <SchoolImage
                src={faithLife.image}
                alt={faithLife.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                fallbackLabel={faithLife.heading}
              />
            </div>
          </div>
        </div>

        {/* Core values grid */}
        <div className="mt-16 border-t border-line pt-14">
          <h3 className="text-center font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Our Core Values
          </h3>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-primary/30"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <SchoolIcon name={value.icon} className="h-5 w-5" />
                </div>
                <h4 className="mt-4 font-serif text-lg font-semibold text-ink">
                  {value.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
