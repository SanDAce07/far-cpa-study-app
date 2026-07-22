export function MarkdownBlock({ body }: { body: string }) {
  return (
    <div className="space-y-4 text-base leading-7 text-slate-700">
      {body.split("\n\n").map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
