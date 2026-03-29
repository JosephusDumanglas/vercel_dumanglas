function parseSteps(text: string | null | undefined): string[] {
  if (!text?.trim()) return [];
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => line.replace(/^\d+\.\s*/, ""));
}

export function ExerciseInstructions({
  instructions,
  listClassName = "mt-3",
}: {
  instructions: string | null | undefined;
  listClassName?: string;
}) {
  const steps = parseSteps(instructions);
  if (steps.length === 0) return null;

  return (
    <ol
      className={`${listClassName} list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--muted)] marker:text-[var(--accent)] marker:font-semibold`}
    >
      {steps.map((step, i) => (
        <li key={i} className="pl-1">
          {step}
        </li>
      ))}
    </ol>
  );
}
