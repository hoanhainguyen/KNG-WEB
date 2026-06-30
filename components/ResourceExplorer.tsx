"use client";

import { Search } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { ResourceItem } from "@/types/content";

type ResourceExplorerProps = {
  resources: ResourceItem[];
  audiences: string[];
  topics: string[];
};

export function ResourceExplorer({
  resources,
  audiences,
  topics,
}: ResourceExplorerProps) {
  const [query, setQuery] = useState("");
  const [audience, setAudience] = useState("Tất cả");
  const [topic, setTopic] = useState("Tất cả");

  const filteredResources = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesQuery =
        !normalizedQuery ||
        `${resource.title} ${resource.summary} ${resource.type}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesAudience = audience === "Tất cả" || resource.audience === audience;
      const matchesTopic = topic === "Tất cả" || resource.topic === topic;

      return matchesQuery && matchesAudience && matchesTopic;
    });
  }, [audience, query, resources, topic]);

  return (
    <div className="rounded-md border border-[#E6DDD0] bg-white p-5 shadow-sm">
      <div className="grid gap-3 lg:grid-cols-[1fr_180px_220px]">
        <label className="relative block">
          <span className="sr-only">Tìm tài nguyên</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8B5A2B]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tìm bản vẽ, CNC, vật liệu, checklist..."
            className="min-h-12 w-full rounded-md border border-[#D8CBB9] bg-[#FBFAF8] pl-11 pr-3 text-sm outline-none transition focus:border-[#8B5A2B] focus:ring-2 focus:ring-[#8B5A2B]/15"
          />
        </label>
        <label>
          <span className="sr-only">Đối tượng</span>
          <select
            value={audience}
            onChange={(event) => setAudience(event.target.value)}
            className="min-h-12 w-full rounded-md border border-[#D8CBB9] bg-[#FBFAF8] px-3 text-sm font-semibold text-[#4A2C1A] outline-none focus:border-[#8B5A2B]"
          >
            {audiences.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Chủ đề</span>
          <select
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="min-h-12 w-full rounded-md border border-[#D8CBB9] bg-[#FBFAF8] px-3 text-sm font-semibold text-[#4A2C1A] outline-none focus:border-[#8B5A2B]"
          >
            {topics.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredResources.map((resource) => (
          <article key={resource.title} className="overflow-hidden rounded-md border border-[#E6DDD0] bg-[#FBFAF8]">
            <div className="relative aspect-[16/9]">
              <Image
                src={resource.image}
                alt={resource.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[#6B7A40]/12 px-3 py-1 text-[#3E4A20]">
                  {resource.type}
                </span>
                <span className="rounded-full bg-[#C77B30]/12 px-3 py-1 text-[#8B4E1B]">
                  {resource.topic}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#2E2E2E]">{resource.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5A5A5A]">{resource.summary}</p>
              <p className="mt-4 text-sm font-semibold text-[#8B5A2B]">
                Dành cho: {resource.audience}
              </p>
            </div>
          </article>
        ))}
      </div>

      {filteredResources.length === 0 ? (
        <p className="mt-6 rounded-md bg-[#F5EFE6] px-4 py-3 text-sm font-semibold text-[#4A2C1A]">
          Chưa có tài nguyên phù hợp với bộ lọc hiện tại.
        </p>
      ) : null}
    </div>
  );
}
