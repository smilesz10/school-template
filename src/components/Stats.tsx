import type { SchoolStat } from "@/config/school.config";

interface StatsProps {
  stats: SchoolStat[];
  schoolShortName: string;
}

export function Stats({ stats, schoolShortName }: StatsProps) {
  return (
    <section
      aria-label={`${schoolShortName} key facts`}
      className="relative z-10 border-b border-line bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={`${stat.label}-${index}`}
              className="rounded-lg border border-line bg-surface px-5 py-5 text-center sm:text-left"
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {stat.label}
              </dt>
              <dd className="mt-2 font-serif text-2xl font-bold text-primary sm:text-3xl">
                {stat.value}
              </dd>
              {stat.note ? (
                <p className="mt-1 text-xs text-muted">{stat.note}</p>
              ) : null}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
