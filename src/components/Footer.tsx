import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import type { SchoolConfig } from "@/config/school.config";
import { buildTelUrl } from "@/lib/format";
import { SchoolImage } from "./SchoolImage";

interface FooterProps {
  school: SchoolConfig;
}

export function Footer({ school }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialItems = [
    { key: "facebook", label: "Facebook", url: school.socials.facebook, Icon: Facebook },
    { key: "instagram", label: "Instagram", url: school.socials.instagram, Icon: Instagram },
    { key: "twitter", label: "Twitter / X", url: school.socials.twitter, Icon: Twitter },
    { key: "youtube", label: "YouTube", url: school.socials.youtube, Icon: Youtube },
  ].filter((item): item is typeof item & { url: string } => Boolean(item.url?.trim()));

  return (
    <footer className="bg-primary-deeper text-white">
      {/* Accent divider stripe */}
      <div aria-hidden="true" className="flex h-1 w-full">
        <div className="w-2/3 bg-primary" />
        <div className="w-1/3 bg-accent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* School identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white/25 bg-white">
                <SchoolImage
                  src={school.logo}
                  alt={school.logoAlt}
                  fill
                  sizes="48px"
                  className="object-cover"
                  fallbackLabel={school.shortName}
                  compact
                />
              </div>
              <div>
                <p className="font-serif text-lg font-bold leading-snug text-white">
                  {school.name}
                </p>
                <p className="text-xs text-white/75">{school.type}</p>
              </div>
            </div>

            <p className="mt-4 font-serif text-sm italic text-white/90">
              &ldquo;{school.motto}&rdquo;
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              {school.heroSummary}
            </p>

            {socialItems.length > 0 ? (
              <div className="mt-6 flex items-center gap-3">
                {socialItems.map(({ key, label, url, Icon }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${school.shortName} on ${label}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-accent"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {school.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                <span>{school.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                <a href={buildTelUrl(school.phone)} className="hover:text-white">
                  {school.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                <a href={`mailto:${school.email}`} className="break-all hover:text-white">
                  {school.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row">
          <p>
            &copy; {currentYear} {school.name}. All rights reserved.
          </p>
          <p>{school.motto}</p>
        </div>
      </div>
    </footer>
  );
}
