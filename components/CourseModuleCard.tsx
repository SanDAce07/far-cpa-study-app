import { getTopic } from "@/data/topics";
import type { CourseGuideModule } from "@/types";
import Link from "next/link";

export function CourseModuleCard({ module }: { module: CourseGuideModule }) {
  return (
    <article className="rounded-md border border-border bg-panel p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-accent-strong">
            {module.moduleCode}
          </p>
          <h2 className="mt-2 text-xl font-semibold text-foreground">
            {module.title}
          </h2>
        </div>
        <Link
          href={`/course-guide/${module.courseId}#${module.id}`}
          className="rounded-md border border-border px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
        >
          Open module
        </Link>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{module.summary}</p>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <StudyList title="Rules to Memorize" items={module.highYieldRules} />
        <StudyList title="Formulas and Entries" items={module.formulasAndEntries} />
        <StudyList title="Exam Traps" items={module.examTraps} />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {module.relatedTopicIds.map((topicId) => {
          const topic = getTopic(topicId);
          if (!topic) {
            return null;
          }

          return (
            <Link
              key={topic.id}
              href={`/study/${topic.areaId}/${topic.id}`}
              className="rounded-sm bg-panel-muted px-2 py-1 text-xs font-semibold text-slate-600 transition hover:bg-accent-soft hover:text-accent-strong focus-visible:outline-2"
            >
              {topic.name}
            </Link>
          );
        })}
      </div>
    </article>
  );
}

function StudyList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-md border border-border bg-white p-4">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
