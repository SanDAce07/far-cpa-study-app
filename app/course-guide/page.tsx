import { CourseModuleCard } from "@/components/CourseModuleCard";
import { PageHeader } from "@/components/PageHeader";
import { courseGuides } from "@/data/courseGuides";
import Link from "next/link";

export default function CourseGuidePage() {
  const moduleCount = courseGuides.reduce(
    (sum, guide) => sum + guide.modules.length,
    0,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="F1-F6 notes"
        title="Study from your FAR course notes"
        description="Course files are grouped into focused modules with direct paths into the related FAR topics."
        stats={
          <div className="grid gap-3 sm:grid-cols-3">
          <Metric label="Course files" value={courseGuides.length.toString()} />
          <Metric label="Modules" value={moduleCount.toString()} />
          <Metric label="View" value="Outline" />
          </div>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {courseGuides.map((guide) => (
          <article
            key={guide.id}
            className="flex h-full flex-col rounded-md border border-border bg-panel p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[var(--shadow-soft)]"
          >
            <p className="text-sm font-semibold text-accent-strong">
              {guide.sourceFileName}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              {guide.title}
            </h2>
            <p className="mt-3 min-h-24 text-sm leading-6 text-slate-600">
              {guide.summary}
            </p>
            <p className="mt-4 text-sm text-slate-500">
              {guide.modules.length} modules
            </p>
            <Link
              href={`/course-guide/${guide.id}`}
              className="mt-auto inline-flex w-fit rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
            >
              Open {guide.id.toUpperCase()}
            </Link>
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">
            Module outline
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Each row stays compact here. Open a course for module-level detail.
          </p>
        </div>
        <div className="grid gap-4">
          {courseGuides.flatMap((guide) =>
            guide.modules.map((module) => (
              <CourseModuleCard key={module.id} module={module} compact />
            )),
          )}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-panel-muted p-3 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
