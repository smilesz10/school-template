interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
          isDark ? "text-white/80" : "text-accent"
        }`}
      >
        <span
          className={`h-px w-6 ${isDark ? "bg-white/60" : "bg-accent"}`}
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        {heading}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-white/85" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
