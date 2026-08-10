import { CourseModuleCard } from "@/components/CourseModuleCard";
import { PageHeader } from "@/components/PageHeader";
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
      <PageHeader
        eyebrow={guide.sourceFileName}
        title={guide.title}
        description={`${guide.modules.length} focused modules from this course file.`}
        actions={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/course-guide"
              className="rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
            >
              Back to F1-F6
            </Link>
            <Link
              href="/study"
              className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
            >
              Blueprint study
            </Link>
          </div>
        }
      />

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
