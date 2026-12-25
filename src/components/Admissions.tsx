import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { AdmissionsForm } from "./AdmissionsForm";
import { SectionHeading } from "./SectionHeading";

interface AdmissionsProps {
  school: SchoolConfig;
}

/**
 * Home page admissions preview with steps, shared inquiry form,
 * and a clear link to the full /admissions page.
 */
export function Admissions({ school }: AdmissionsProps) {
  const { admissions } = school;

  return (
    <section
      id="admissions"
      className="border-t border-line bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Steps & overview */}
        <div className="lg:col-span-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
            <span
              className={`h-2 w-2 rounded-full ${
                admissions.open ? "bg-accent" : "bg-primary"
              }`}
              aria-hidden="true"
            />
            {admissions.open ? admissions.termLabel : "Admissions Currently Closed"}
          </div>

          <SectionHeading
            eyebrow={admissions.eyebrow}
            heading={admissions.heading}
            description={admissions.description}
          />

          <ol className="mt-10 space-y-6">
            {admissions.steps.map((item) => (
              <li key={item.step} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-xs">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-md border border-primary bg-background px-5 py-3 text-sm font-semibold text-primary shadow-xs transition-colors hover:bg-primary hover:text-white"
            >
              <span>View Full Admissions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Shared frontend-only admissions inquiry form */}
        <div className="lg:col-span-6">
          <AdmissionsForm school={school} idPrefix="home-admissions" />
        </div>
      </div>
    </section>
  );
}
