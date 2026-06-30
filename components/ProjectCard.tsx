import { ArrowUpRight, Cpu, Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { StudentProject } from "@/types/content";

export function ProjectCard({ project }: { project: StudentProject }) {
  return (
    <article className="group overflow-hidden rounded-md border border-[#E6DDD0] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C77B30]/55 hover:shadow-xl">
      <Link href={`/san-pham-sinh-vien/${project.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(18,26,20,0.72))] opacity-80 transition group-hover:opacity-95" />
          <div className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-xs font-bold text-[#4A2C1A] shadow-sm">
            {project.year}
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#0F766E] px-3 py-1 text-xs font-bold text-white">
              {project.category}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#4A2C1A] shadow-sm transition group-hover:bg-[#C77B30] group-hover:text-white">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
        </div>
      </Link>
      <div className="p-5">
        <h3 className="text-xl font-bold text-[#2E2E2E]">
          <Link href={`/san-pham-sinh-vien/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#5A5A5A]">{project.description}</p>
        <div className="mt-5 grid gap-3 border-t border-[#EFE6DA] pt-4 text-sm">
          <p className="flex items-center gap-2 font-semibold text-[#4A2C1A]">
            <Layers className="h-4 w-4 text-[#6B7A40]" />
            {project.material}
          </p>
          <p className="flex items-start gap-2 text-[#5A5A5A]">
            <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#C77B30]" />
            {project.technology}
          </p>
          <p className="text-sm font-semibold text-[#0F766E]">{project.student}</p>
        </div>
      </div>
    </article>
  );
}
