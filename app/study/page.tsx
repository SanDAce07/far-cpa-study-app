import { PageHeader } from "@/components/PageHeader";
import { areas } from "@/data/areas";
import { courseGuides } from "@/data/courseGuides";
import { getTopicsByArea } from "@/data/topics";
import Link from "next/link";

export default function StudyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Study"
        title="FAR content areas"
        description="Open an area to review study guides, examples, and exam traps. Use the F1-F6 guide when you want the same order as your course notes."
      />
      <section className="rounded-md border border-border bg-panel p-5 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
              Uploaded course notes
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              F1-F6 study guide
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
              {courseGuides.length} Word documents are now summarized into
              modules with rules, formulas, entries, traps, and linked practice
              topics.
            </p>
          </div>
          <Link
            href="/course-guide"
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Open F1-F6 guide
          </Link>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {areas.map((area) => {
          const areaTopics = getTopicsByArea(area.id);
          return (
            <article
              key={area.id}
              className="flex h-full flex-col rounded-md border border-border bg-panel p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[var(--shadow-soft)]"
            >
              <p className="text-sm font-semibold text-accent-strong">
                {area.weight}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-foreground">
                {area.shortTitle}
              </h2>
              <p className="mt-3 min-h-20 text-sm leading-6 text-slate-600">
                {area.description}
              </p>
              <p className="mt-4 text-sm text-slate-500">
                {areaTopics.length} topics
              </p>
              <Link
                href={`/study/${area.id}`}
                className="mt-auto inline-flex w-fit rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-strong focus-visible:outline-2"
              >
                Open area
              </Link>
            </article>
          );
        })}
      </section>
    </div>
  );
}
