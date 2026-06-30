import Image from "next/image";
import Link from "next/link";
import type { NewsPost } from "@/types/content";

export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <article className="overflow-hidden rounded-md border border-[#E6DDD0] bg-white">
      <Link href={`/tin-tuc/${post.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 hover:scale-105"
          />
        </div>
      </Link>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase">
          <span className="text-[#6B7A40]">{post.category}</span>
          <time className="text-[#8B5A2B]" dateTime={post.date}>{post.date}</time>
        </div>
        <h3 className="mt-3 text-lg font-bold text-[#2E2E2E]">
          <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#5A5A5A]">{post.summary}</p>
      </div>
    </article>
  );
}
