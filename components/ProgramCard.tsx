import type { Program } from "@/types/content";

export function ProgramCard({ program }: { program: Program }) {
  const Icon = program.icon;

  return (
    <article className="rounded-md border border-[#E6DDD0] bg-white p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#8B5A2B] text-white">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#2E2E2E]">{program.title}</h3>
          <p className="mt-2 text-sm leading-6 text-[#5A5A5A]">{program.description}</p>
        </div>
      </div>
      <ul className="mt-5 grid gap-2 text-sm text-[#4A2C1A]">
        {program.outcomes.map((outcome) => (
          <li key={outcome} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C77B30]" />
            <span>{outcome}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
