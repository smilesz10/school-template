"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { SchoolConfig } from "@/config/school.config";
import { SchoolImage } from "./SchoolImage";

interface NavbarProps {
  school: SchoolConfig;
}

export function Navbar({ school }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActiveLink = (href: string) => {
    if (href.includes("#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? "border-line bg-background/95 shadow-sm backdrop-blur-md"
          : "border-line/70 bg-background/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 focus-visible:rounded-md"
          onClick={() => setMenuOpen(false)}
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-primary/20 bg-surface shadow-xs transition-transform duration-200 group-hover:scale-105">
            <SchoolImage
              src={school.logo}
              alt={school.logoAlt}
              fill
              sizes="44px"
              className="object-cover"
              fallbackLabel={school.shortName}
              compact
              priority
            />
          </div>
          <div className="min-w-0">
            <span className="block truncate font-serif text-base font-bold leading-tight text-primary sm:text-lg">
              {school.shortName}
            </span>
            <span className="hidden truncate text-xs text-muted sm:block">
              {school.motto}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {school.navLinks.map((item) => {
            const active = isActiveLink(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-primary underline decoration-accent decoration-2 underline-offset-8"
                    : "text-ink/85 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/admissions"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-dark"
          >
            Apply Now
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-ink transition-colors hover:bg-surface lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-line bg-background px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {school.navLinks.map((item) => {
              const active = isActiveLink(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-primary-soft text-primary font-semibold"
                      : "text-ink hover:bg-primary-soft hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-line">
              <Link
                href="/admissions"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Apply Now
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
