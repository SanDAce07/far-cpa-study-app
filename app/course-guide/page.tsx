import { CourseModuleCard } from "@/components/CourseModuleCard";
import { courseGuides } from "@/data/courseGuides";
import Link from "next/link";

export default function CourseGuidePage() {
  const moduleCount = courseGuides.reduce(
    (sum, guide) => sum + guide.modules.length,
    0,
  );

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-border bg-panel p-5">
        <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
          F1-F6 Study Guide
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">
          Study from your uploaded FAR course notes
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          These guides are organized from the six Word documents you provided and
          rewritten into app-friendly study modules with rules, formulas,
          entries, exam traps, and links back to the FAR blueprint topics.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Metric label="Course files" value={courseGuides.length.toString()} />
          <Metric label="Modules" value={moduleCount.toString()} />
          <Metric label="Source path" value="Downloads" />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {courseGuides.map((guide) => (
          <article
            key={guide.id}
            className="rounded-md border border-border bg-panel p-5"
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
              className="mt-5 inline-flex rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
            >
              Open {guide.id.toUpperCase()}
            </Link>
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">
            All F1-F6 modules
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Scan the full course outline, then open a module or jump into the
            linked blueprint topic when you want practice questions.
          </p>
        </div>
        <div className="grid gap-4">
          {courseGuides.flatMap((guide) =>
            guide.modules.map((module) => (
              <CourseModuleCard key={module.id} module={module} />
            )),
          )}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-panel-muted p-3">
      <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
