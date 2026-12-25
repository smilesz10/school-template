"use client";

import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { SchoolConfig } from "@/config/school.config";
import { buildWhatsAppUrl } from "@/lib/format";

interface AdmissionsFormProps {
  school: SchoolConfig;
  idPrefix?: string;
}

interface FormState {
  parentName: string;
  phone: string;
  studentClass: string;
}

interface FormErrors {
  parentName?: string;
  phone?: string;
  studentClass?: string;
}

/**
 * Shared frontend-only admissions inquiry form reused on both the home page
 * preview and the dedicated /admissions page.
 */
export function AdmissionsForm({
  school,
  idPrefix = "admissions",
}: AdmissionsFormProps) {
  const { admissions } = school;
  const [form, setForm] = useState<FormState>({
    parentName: "",
    phone: "",
    studentClass: admissions.classOptions[0] ?? "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const nameId = `${idPrefix}-parent-name`;
  const phoneId = `${idPrefix}-parent-phone`;
  const classId = `${idPrefix}-student-class`;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.parentName.trim().length < 2) {
      next.parentName = "Please enter the parent or guardian's full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 9) {
      next.phone = "Please enter a valid phone number (at least 9 digits).";
    }
    if (!form.studentClass.trim()) {
      next.studentClass = "Please select the class the student is applying for.";
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted({ ...form });
  };

  const handleReset = () => {
    setSubmitted(null);
    setForm({
      parentName: "",
      phone: "",
      studentClass: admissions.classOptions[0] ?? "",
    });
    setErrors({});
  };

  const followUpWhatsAppUrl = submitted
    ? buildWhatsAppUrl(
        school.whatsapp,
        `Hello, my name is ${submitted.parentName}. I am inquiring about admission into ${submitted.studentClass} at ${school.shortName}. My phone number is ${submitted.phone}.`
      )
    : buildWhatsAppUrl(school.whatsapp, school.whatsappMessage);

  return (
    <div className="rounded-2xl border border-line bg-background p-7 shadow-md sm:p-9">
      {submitted ? (
        <div role="status" aria-live="polite" className="py-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h3 className="mt-5 font-serif text-2xl font-semibold text-ink">
            {admissions.successHeading}
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
            {admissions.successMessage}
          </p>

          <dl className="mx-auto mt-6 max-w-sm rounded-lg border border-line bg-surface p-4 text-left text-sm">
            <div className="flex justify-between gap-4 py-1">
              <dt className="text-muted">Parent / Guardian</dt>
              <dd className="font-medium text-ink">{submitted.parentName}</dd>
            </div>
            <div className="flex justify-between gap-4 py-1">
              <dt className="text-muted">Phone</dt>
              <dd className="font-medium text-ink">{submitted.phone}</dd>
            </div>
            <div className="flex justify-between gap-4 py-1">
              <dt className="text-muted">Class Applying For</dt>
              <dd className="font-medium text-ink">{submitted.studentClass}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={followUpWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-md border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <>
          <h3 className="font-serif text-2xl font-semibold text-ink">
            {admissions.formTitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {admissions.formDescription}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <div>
              <label
                htmlFor={nameId}
                className="block text-sm font-semibold text-ink"
              >
                Parent / Guardian Name
              </label>
              <input
                id={nameId}
                name="parentName"
                type="text"
                autoComplete="name"
                required
                value={form.parentName}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, parentName: e.target.value }));
                  if (errors.parentName) {
                    setErrors((prev) => ({ ...prev, parentName: undefined }));
                  }
                }}
                placeholder="e.g., Mary Okello"
                aria-invalid={Boolean(errors.parentName)}
                aria-describedby={errors.parentName ? `${nameId}-error` : undefined}
                className="mt-1.5 block w-full rounded-md border border-line bg-background px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {errors.parentName ? (
                <p id={`${nameId}-error`} className="mt-1.5 text-xs font-medium text-primary">
                  {errors.parentName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor={phoneId}
                className="block text-sm font-semibold text-ink"
              >
                Phone Number
              </label>
              <input
                id={phoneId}
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={form.phone}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, phone: e.target.value }));
                  if (errors.phone) {
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                  }
                }}
                placeholder="e.g., +256 7XX XXX XXX"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
                className="mt-1.5 block w-full rounded-md border border-line bg-background px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {errors.phone ? (
                <p id={`${phoneId}-error`} className="mt-1.5 text-xs font-medium text-primary">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor={classId}
                className="block text-sm font-semibold text-ink"
              >
                Class Applying For
              </label>
              <select
                id={classId}
                name="studentClass"
                required
                value={form.studentClass}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, studentClass: e.target.value }));
                  if (errors.studentClass) {
                    setErrors((prev) => ({ ...prev, studentClass: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.studentClass)}
                aria-describedby={errors.studentClass ? `${classId}-error` : undefined}
                className="mt-1.5 block w-full rounded-md border border-line bg-background px-4 py-3 text-sm text-ink transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {admissions.classOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.studentClass ? (
                <p id={`${classId}-error`} className="mt-1.5 text-xs font-medium text-primary">
                  {errors.studentClass}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-dark"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Inquiry</span>
            </button>
          </form>
        </>
      )}
    </div>
  );
}
