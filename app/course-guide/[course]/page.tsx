import { CourseModuleCard } from "@/components/CourseModuleCard";
import { courseGuides, getCourseGuide } from "@/data/courseGuides";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return courseGuides.map((guide) => ({
    course: guide.id,
  }));
}

export default async function CourseGuideDetailPage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course } = await params;
  const guide = getCourseGuide(course);

  if (!guide) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-border bg-panel p-5">
        <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
          {guide.sourceFileName}
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">
          {guide.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          {guide.summary}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href="/course-guide"
            className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
          >
            Back to F1-F6
          </Link>
          <Link
            href="/study"
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Open blueprint study
          </Link>
        </div>
      </section>

      <section className="grid gap-4">
        {guide.modules.map((module) => (
          <div key={module.id} id={module.id} className="scroll-mt-6">
            <CourseModuleCard module={module} />
          </div>
        ))}
      </section>
    </div>
  );
}
