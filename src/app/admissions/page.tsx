import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ClipboardList,
  GraduationCap,
  Info,
  Mail,
  MessageCircle,
  Phone,
  Wallet,
} from "lucide-react";
import { AdmissionsForm } from "@/components/AdmissionsForm";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { schoolConfig } from "@/config/school.config";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/format";

export const metadata: Metadata = {
  title: "Admissions",
  description: `Admissions information, steps, classes offered, requirements, and inquiry form for ${schoolConfig.name} in ${schoolConfig.location}. Motto: "${schoolConfig.motto}".`,
};

export default function AdmissionsPage() {
  const { admissions } = schoolConfig;
  const whatsappUrl = buildWhatsAppUrl(
    schoolConfig.whatsapp,
    schoolConfig.whatsappMessage
  );
  const telUrl = buildTelUrl(schoolConfig.phone);

  return (
    <>
      <Navbar school={schoolConfig} />
      <main id="main-content">
        <PageHero
          school={schoolConfig}
          eyebrow={admissions.open ? admissions.termLabel : "Admissions Information"}
          title="Admissions"
          description={admissions.description}
        >
          <a
            href="#inquiry-form"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-md transition-colors hover:bg-surface"
          >
            <span>Apply / Inquire Now</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-accent-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </PageHero>

        {/* Admissions steps */}
        <section className="bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="How to Join"
              heading="Simple Admissions Steps"
              description="Follow the steps below to begin an admission inquiry or schedule a campus visit."
              align="center"
            />

            <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {admissions.steps.map((item) => (
                <li
                  key={item.step}
                  className="flex flex-col rounded-xl border border-line bg-surface p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {item.step}
                  </div>
                  <h2 className="mt-5 font-serif text-lg font-semibold text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Classes offered (S.1 – S.6 from config) */}
        <section className="border-t border-line bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Levels"
              heading={admissions.classesHeading}
              description={admissions.classesDescription}
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {admissions.classOptions.map((classLabel) => (
                <div
                  key={classLabel}
                  className="flex items-center gap-3.5 rounded-xl border border-line bg-background px-5 py-4 shadow-xs"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-serif text-base font-semibold text-ink">
                    {classLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements & Fees Note (TBD placeholders from config) */}
        <section className="border-t border-line bg-background py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            {/* Required documents */}
            <article className="rounded-2xl border border-line bg-surface p-7 sm:p-9">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-semibold text-ink">
                {admissions.requirements.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {admissions.requirements.description}
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-5">
                {admissions.requirements.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-ink"
                  >
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Fees note */}
            <article className="rounded-2xl border border-line bg-surface p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Wallet className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                  {admissions.feesNote.status}
                </span>
              </div>
              <h2 className="mt-5 font-serif text-2xl font-semibold text-ink">
                {admissions.feesNote.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {admissions.feesNote.summary}
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-5">
                {admissions.feesNote.notes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-sm font-medium text-ink"
                  >
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* Shared Inquiry Form + Contact / WhatsApp Help Card */}
        <section
          id="inquiry-form"
          className="border-t border-line bg-surface py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-7">
              <AdmissionsForm school={schoolConfig} idPrefix="admissions-page" />
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-2xl bg-gradient-to-br from-primary via-primary-dark to-accent p-8 text-white shadow-lg sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  Admissions Desk Help
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                  Need Assistance With Your Application?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                  Contact {schoolConfig.shortName} directly for verified fee
                  details, interview dates, and document guidance.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-white/90">
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <a href={telUrl} className="hover:underline">
                      {schoolConfig.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${schoolConfig.email}`}
                      className="break-all hover:underline"
                    >
                      {schoolConfig.email}
                    </a>
                  </li>
                </ul>

                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3.5 text-sm font-semibold text-accent shadow-sm transition-colors hover:bg-surface"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-center rounded-md border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    View Office Hours &amp; Location
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer school={schoolConfig} />
      <WhatsAppButton school={schoolConfig} />
    </>
  );
}
