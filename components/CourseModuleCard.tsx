import { getTopic } from "@/data/topics";
import type { CourseGuideModule } from "@/types";
import Link from "next/link";

export function CourseModuleCard({
  module,
  compact = false,
}: {
  module: CourseGuideModule;
  compact?: boolean;
}) {
  const primaryTopic = module.relatedTopicIds
    .map((topicId) => getTopic(topicId))
    .find(Boolean);

  return (
    <article className="rounded-md border border-border bg-panel p-5 shadow-[var(--shadow-card)] transition hover:border-accent/40 hover:shadow-[var(--shadow-soft)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-accent-strong">
            {module.moduleCode}
          </p>
          <h2 className="mt-2 text-xl font-semibold text-foreground">
            {module.title}
          </h2>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {primaryTopic ? (
            <Link
              href={`/study/${primaryTopic.areaId}/${primaryTopic.id}`}
              className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
            >
              Study topic
            </Link>
          ) : null}
          <Link
            href={`/course-guide/${module.courseId}#${module.id}`}
            className="rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Open
          </Link>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{module.summary}</p>
      {compact ? (
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
          <span className="rounded-sm bg-panel-muted px-2 py-1">
            {module.highYieldRules.length} rules
          </span>
          <span className="rounded-sm bg-panel-muted px-2 py-1">
            {module.formulasAndEntries.length} formulas/entries
          </span>
          <span className="rounded-sm bg-panel-muted px-2 py-1">
            {module.examTraps.length} traps
          </span>
        </div>
      ) : (
        <details className="mt-5 border-t border-border/80 pt-5">
          <summary className="cursor-pointer text-sm font-semibold text-accent-strong">
            Rules, formulas, and traps
          </summary>
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <StudyList title="Rules to Memorize" items={module.highYieldRules} />
            <StudyList title="Formulas and Entries" items={module.formulasAndEntries} />
            <StudyList title="Exam Traps" items={module.examTraps} />
          </div>
        </details>
      )}
      {module.relatedTopicIds.length > 0 ? (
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
      ) : null}
    </article>
  );
}

function StudyList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
