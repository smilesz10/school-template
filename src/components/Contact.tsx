import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/format";
import { SectionHeading } from "./SectionHeading";

interface ContactProps {
  school: SchoolConfig;
}

export function Contact({ school }: ContactProps) {
  const telUrl = buildTelUrl(school.phone);
  const whatsappUrl = buildWhatsAppUrl(school.whatsapp, school.whatsappMessage);

  return (
    <section
      id="contact"
      className="border-t border-line bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact cards */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Contact Us"
              heading="We Would Love to Hear From You"
              description="Reach our administration or admissions desk for inquiries, campus visits, or parent support."
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-background p-6 shadow-xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-ink">
                  Location
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {school.address}
                </p>
              </div>

              <a
                href={telUrl}
                className="group rounded-xl border border-line bg-background p-6 shadow-xs transition-colors hover:border-primary/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-ink group-hover:text-primary">
                  Phone
                </h3>
                <p className="mt-1.5 text-sm font-medium text-muted">
                  {school.phone}
                </p>
              </a>

              <a
                href={`mailto:${school.email}`}
                className="group rounded-xl border border-line bg-background p-6 shadow-xs transition-colors hover:border-primary/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-ink group-hover:text-primary">
                  Email
                </h3>
                <p className="mt-1.5 break-all text-sm font-medium text-muted">
                  {school.email}
                </p>
              </a>

              <div className="rounded-xl border border-line bg-background p-6 shadow-xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-ink">
                  Office Hours
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {school.officeHours}
                </p>
              </div>
            </div>
          </div>

          {/* Direct visit / WhatsApp callout card */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-br from-primary via-primary-dark to-accent p-8 text-white shadow-lg sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                Direct Support
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                Speak Directly With Our Admissions Desk
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                Need directions to {school.location}, term dates, or entry
                requirements? Send us a message on WhatsApp or call during office
                hours.
              </p>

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
                <a
                  href={telUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {school.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
