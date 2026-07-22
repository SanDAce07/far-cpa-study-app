import { MarkdownBlock } from "@/components/MarkdownBlock";
import { ReviewedToggle } from "@/components/ReviewedToggle";
import { TopicNav } from "@/components/TopicNav";
import { getArea } from "@/data/areas";
import { getBlueprintTasksByTopic } from "@/data/blueprintTasks";
import { getCourseModulesByTopic } from "@/data/courseGuides";
import { getFormulaDrillsByTopic } from "@/data/formulaDrills";
import { getSimulationsByTopic } from "@/data/simulations";
import { getStudyDeepDive } from "@/data/studyDeepDives";
import { getStudyGuide } from "@/data/studyGuides";
import { getTopic, topics } from "@/data/topics";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { AreaId } from "@/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((topic) => ({
    area: topic.areaId,
    topic: topic.id,
  }));
}

export default async function StudyTopicPage({
  params,
}: {
  params: Promise<{ area: AreaId; topic: string }>;
}) {
  const { area: areaId, topic: topicId } = await params;
  const area = getArea(areaId);
  const topic = getTopic(topicId);
  const guide = getStudyGuide(topicId);
  const deepDive = getStudyDeepDive(topicId);
  const blueprintTasks = getBlueprintTasksByTopic(topicId);
  const relatedCourseModules = getCourseModulesByTopic(topicId);
  const relatedDrills = getFormulaDrillsByTopic(topicId);
  const relatedSimulations = getSimulationsByTopic(topicId);

  if (!area || !topic || !guide || topic.areaId !== area.id) {
    notFound();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <TopicNav activeTopicId={topic.id} />
      <article className="space-y-6">
        <section className="rounded-md border border-border bg-panel p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-accent-strong">
                {area.shortTitle} | {area.weight}
              </p>
              <h1 className="mt-2 max-w-3xl text-3xl font-semibold text-foreground">
                {topic.name}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
                {topic.summary}
              </p>
            </div>
            <ReviewedToggle topicId={topic.id} />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={`/practice/${topic.id}`}
              className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
            >
              Practice this topic
            </Link>
            {relatedDrills.length > 0 ? (
              <Link
                href="/drills"
                className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
              >
                Drill formulas
              </Link>
            ) : null}
            {relatedSimulations.length > 0 ? (
              <Link
                href="/simulations"
                className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
              >
                Work simulations
              </Link>
            ) : null}
            <Link
              href={`/study/${area.id}`}
              className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
            >
              Back to area
            </Link>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-md border border-border bg-panel p-5">
            <h2 className="text-xl font-semibold text-foreground">
              Blueprint Skills
            </h2>
            <ul className="mt-4 space-y-3">
              {blueprintTasks.map((task) => (
                <li key={task.id} className="text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-accent-strong">
                    {task.skillLevel}:
                  </span>{" "}
                  {task.task}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-border bg-panel p-5">
            <h2 className="text-xl font-semibold text-foreground">
              Related Drills
            </h2>
            {relatedDrills.length === 0 ? (
              <p className="mt-4 text-sm leading-6 text-slate-600">
                No separate drill is needed for this topic yet.
              </p>
            ) : (
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
                {relatedDrills.map((drill) => (
                  <li key={drill.id}>{drill.title}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="rounded-md border border-border bg-panel p-5">
            <h2 className="text-xl font-semibold text-foreground">
              Related Simulations
            </h2>
            {relatedSimulations.length === 0 ? (
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Use MCQs and drills for this topic, then test mixed cases in the
                full exam.
              </p>
            ) : (
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
                {relatedSimulations.map((simulation) => (
                  <li key={simulation.id}>
                    <Link
                      href={`/simulations/${simulation.id}`}
                      className="font-semibold text-accent-strong hover:underline"
                    >
                      {simulation.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="rounded-md border border-border bg-panel p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                F1-F6 Course Guide Links
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                These modules come from the Word study files you uploaded and are
                matched to this blueprint topic.
              </p>
            </div>
            <Link
              href="/course-guide"
              className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
            >
              Open F1-F6 guide
            </Link>
          </div>
          {relatedCourseModules.length === 0 ? (
            <p className="mt-4 text-sm leading-6 text-slate-600">
              No direct F1-F6 module is mapped yet, but the blueprint guide below
              still covers the topic.
            </p>
          ) : (
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {relatedCourseModules.map((module) => (
                <Link
                  key={module.id}
                  href={`/course-guide/${module.courseId}#${module.id}`}
                  className="rounded-md border border-border bg-white p-4 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                >
                  <p className="text-sm font-semibold text-accent-strong">
                    {module.courseId.toUpperCase()} {module.moduleCode}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {module.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {module.summary}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-md border border-border bg-panel p-5">
          <h2 className="text-xl font-semibold text-foreground">
            Plain-English Explanation
          </h2>
          <div className="mt-4">
            <MarkdownBlock body={guide.explanation} />
          </div>
        </section>

        {deepDive ? (
          <>
            <section className="rounded-md border border-border bg-panel p-5">
              <h2 className="text-xl font-semibold text-foreground">
                Concepts to Understand
              </h2>
              <ul className="mt-4 grid gap-3">
                {deepDive.concepts.map((concept) => (
                  <li
                    key={concept}
                    className="rounded-md border border-border bg-panel-muted p-4 text-sm leading-6 text-slate-700"
                  >
                    {concept}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-md border border-border bg-panel p-5">
              <h2 className="text-xl font-semibold text-foreground">
                Formulas and Calculations
              </h2>
              <div className="mt-4 grid gap-3">
                {deepDive.formulas.map((formula) => (
                  <article
                    key={formula.name}
                    className="rounded-md border border-border bg-white p-4"
                  >
                    <h3 className="text-base font-semibold text-foreground">
                      {formula.name}
                    </h3>
                    <p className="mt-2 rounded-sm bg-panel-muted px-3 py-2 font-mono text-sm text-accent-strong">
                      {formula.expression}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {formula.explanation}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-md border border-border bg-panel p-5">
                <h2 className="text-xl font-semibold text-foreground">
                  Accounting Rules to Follow
                </h2>
                <ol className="mt-4 space-y-3">
                  {deepDive.accountingRules.map((rule, index) => (
                    <li key={rule} className="flex gap-3 text-sm leading-6 text-slate-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-accent-soft text-xs font-bold text-accent-strong">
                        {index + 1}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-md border border-border bg-panel p-5">
                <h2 className="text-xl font-semibold text-foreground">
                  FAR Exam Focus
                </h2>
                <ul className="mt-4 space-y-3">
                  {deepDive.examFocus.map((focus) => (
                    <li key={focus} className="flex gap-3 text-sm leading-6 text-slate-700">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-warning" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="rounded-md border border-border bg-panel p-5">
              <h2 className="text-xl font-semibold text-foreground">
                Accounting Treatment and Entries
              </h2>
              <div className="mt-4 grid gap-3">
                {deepDive.journalEntries.map((entry) => (
                  <article
                    key={entry.label}
                    className="rounded-md border border-border bg-white p-4"
                  >
                    <h3 className="text-base font-semibold text-foreground">
                      {entry.label}
                    </h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-sm bg-panel-muted p-3">
                        <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
                          Debit
                        </p>
                        <ul className="mt-2 space-y-1 text-sm text-slate-700">
                          {entry.debits.map((debit) => (
                            <li key={debit}>{debit}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-sm bg-panel-muted p-3">
                        <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">
                          Credit
                        </p>
                        <ul className="mt-2 space-y-1 text-sm text-slate-700">
                          {entry.credits.map((credit) => (
                            <li key={credit}>{credit}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {entry.note}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </>
        ) : null}

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-md border border-border bg-panel p-5">
            <h2 className="text-xl font-semibold text-foreground">Key Rules</h2>
            <ul className="mt-4 space-y-3">
              {guide.keyRules.map((rule) => (
                <li key={rule} className="flex gap-3 text-sm leading-6 text-slate-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-border bg-panel p-5">
            <h2 className="text-xl font-semibold text-foreground">
              Common Pitfalls
            </h2>
            <ul className="mt-4 space-y-3">
              {guide.commonPitfalls.map((pitfall) => (
                <li
                  key={pitfall}
                  className="flex gap-3 text-sm leading-6 text-slate-700"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-warning" />
                  <span>{pitfall}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-md border border-border bg-panel p-5">
          <h2 className="text-xl font-semibold text-foreground">Worked Example</h2>
          <div className="mt-4 rounded-md bg-panel-muted p-4">
            <MarkdownBlock body={guide.example} />
          </div>
        </section>
      </article>
    </div>
  );
}
