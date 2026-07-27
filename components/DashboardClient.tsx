"use client";

import { AreaCard } from "@/components/AreaCard";
import { ProgressBar } from "@/components/ProgressBar";
import { useProgress } from "@/components/ProgressProvider";
import { areas, getArea } from "@/data/areas";
import { courseGuideModules, courseGuides } from "@/data/courseGuides";
import { formulaDrills } from "@/data/formulaDrills";
import { questions } from "@/data/questions";
import { simulations } from "@/data/simulations";
import { topics } from "@/data/topics";
import { getFarBankSnapshot } from "@/lib/farDiagnostics";
import { getAllAreaStats, getContinueTopic, getWeakestArea } from "@/lib/progress";
import { getReadinessReport } from "@/lib/readiness";
import Link from "next/link";

export function DashboardClient() {
  const { progress, ready } = useProgress();
  const areaStats = getAllAreaStats(progress);
  const weakestAreaStats = getWeakestArea(progress);
  const weakestArea = weakestAreaStats ? getArea(weakestAreaStats.areaId) : null;
  const continueTopic = getContinueTopic(progress);
  const readiness = getReadinessReport(progress);
  const bankSnapshot = getFarBankSnapshot();
  const reviewedCount = progress.reviewedTopics.length;
  const attemptedCount = Object.keys(progress.questionAttempts).length;

  return (
    <div className="space-y-8">
      <section className="grid gap-4 rounded-md border border-border bg-panel p-5 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            AICPA FAR blueprint study workspace
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-normal text-foreground sm:text-4xl">
            Build FAR exam readiness from study notes, MCQs, simulations, and drills.
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Content is organized around the current FAR Blueprint areas and
            weighted by exam content and skill allocation. Progress, reviews,
            attempts, simulations, drills, and test history stay on this device.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
          <Metric label="Areas" value={areas.length.toString()} />
          <Metric label="Topics" value={topics.length.toString()} />
          <Metric label="Questions" value={questions.length.toString()} />
          <Metric
            label="CPA-level MCQs"
            value={bankSnapshot.cpaLevelQuestionCount.toString()}
          />
          <Metric
            label="CPA-level mix"
            value={`${bankSnapshot.cpaLevelQuestionPercent}%`}
          />
          <Metric label="Simulations" value={simulations.length.toString()} />
          <Metric label="Drills" value={formulaDrills.length.toString()} />
          <Metric label="Calc labs" value={bankSnapshot.generatedQuestionCount.toString()} />
          <Metric label="Reviewed" value={ready ? reviewedCount.toString() : "-"} />
        </div>
      </section>

      <section className="rounded-md border border-border bg-panel p-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
            FAR primary-prep calibration
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground">
            Bank volume and CPA-level mix now support FAR-only prep
          </h2>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <Metric
            label="MCQ target"
            value={`${bankSnapshot.targetMcqProgressPercent}%`}
          />
          <Metric
            label="CPA scenario MCQs"
            value={bankSnapshot.cpaScenarioQuestionCount.toString()}
          />
          <Metric
            label="TBS target"
            value={`${bankSnapshot.targetSimulationProgressPercent}%`}
          />
          <Metric
            label="Drill target"
            value={`${bankSnapshot.targetDrillProgressPercent}%`}
          />
        </div>
      </section>

      <section className="rounded-md border border-border bg-panel p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
              Uploaded study guide
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              Your F1-F6 Word notes are now inside the app
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
              {courseGuides.length} source files were converted into{" "}
              {courseGuideModules.length} web study modules with rules,
              calculations, entries, exam traps, and links into practice.
            </p>
          </div>
          <Link
            href="/course-guide"
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            Open F1-F6 guide
          </Link>
        </div>
      </section>

      <section className="rounded-md border border-border bg-panel p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
              Exam readiness
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-foreground">
              {readiness.score}% ready
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
              This is an in-app readiness score, not an official CPA Exam score.
              Treat 85% or higher with a completed full exam rehearsal as a strong
              signal that the study system is doing its job.
            </p>
          </div>
          <Link
            href="/blueprint"
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
          >
            View blueprint tracker
          </Link>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-5">
          {readiness.sections.map((section) => (
            <article
              key={section.id}
              className="rounded-md border border-border bg-white p-4"
            >
              <ProgressBar label={section.label} value={section.score} />
              <p className="mt-3 text-xs leading-5 text-slate-500">{section.detail}</p>
              <Link
                href={section.actionHref}
                className="mt-3 inline-flex rounded-md border border-border px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
              >
                {section.actionLabel}
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-5 grid gap-3 lg:grid-cols-3">
          {readiness.gates.map((gate) => (
            <article
              key={gate.id}
              className={`rounded-md border p-4 ${
                gate.passed
                  ? "border-green-200 bg-green-50"
                  : "border-amber-200 bg-amber-50"
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-normal ${
                  gate.passed ? "text-success" : "text-warning"
                }`}
              >
                {gate.passed ? "Gate met" : "Gate open"}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-foreground">
                {gate.label}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {gate.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {areas.map((area) => (
          <AreaCard
            key={area.id}
            area={area}
            stats={areaStats.find((stats) => stats.areaId === area.id)!}
          />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-md border border-border bg-panel p-5 lg:col-span-2">
          <h2 className="text-xl font-semibold text-foreground">Next Best Step</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Continue with {continueTopic.name}. It is the next unreviewed topic
            based on your stored activity.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={`/study/${continueTopic.areaId}/${continueTopic.id}`}
              className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
            >
              Continue studying
            </Link>
            <Link
              href={`/practice/${continueTopic.id}`}
              className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
            >
              Practice this topic
            </Link>
            <Link
              href="/simulations"
              className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
            >
              Work simulations
            </Link>
            <Link
              href="/exam"
              className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
            >
              Full exam
            </Link>
          </div>
        </div>
        <div className="rounded-md border border-border bg-panel p-5">
          <h2 className="text-xl font-semibold text-foreground">Weakest Area</h2>
          {weakestArea && weakestAreaStats ? (
            <div className="mt-2 space-y-2">
              <p className="text-sm leading-6 text-slate-600">
                {weakestArea.shortTitle} is currently lowest based on last-result
                accuracy.
              </p>
              <p className="text-3xl font-semibold text-warning">
                {weakestAreaStats.accuracyPercent}%
              </p>
            </div>
          ) : (
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Answer a few practice questions and this will point you to the area
              that needs the most review.
            </p>
          )}
          <p className="mt-4 text-sm text-slate-500">
            Attempted questions: {ready ? attemptedCount : "-"}
          </p>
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
