import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, UserRound } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { NewsCard } from "@/components/NewsCard";
import { getPublishedPosts } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export async function generateMetadata(
  props: PageProps<"/tin-tuc/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const posts = await getPublishedPosts();
  const post = posts.find((item) => item.slug === slug);

  return {
    title: post?.title ?? "Tin tức",
    description: post?.summary,
  };
}

export default async function NewsDetailPage(props: PageProps<"/tin-tuc/[slug]">) {
  const { slug } = await props.params;
  const posts = await getPublishedPosts();
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const paragraphs = post.content?.length ? post.content : [post.summary];

  return (
    <>
      <article>
        <section className="relative overflow-hidden bg-[#17211A] py-16 text-white">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,26,20,0.96),rgba(18,26,20,0.70),rgba(15,118,110,0.25))]" />
          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/hoat-dong"
              className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/88"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại hoạt động
            </Link>
            <p className="mt-8 inline-flex rounded-full bg-[#0F766E] px-4 py-2 text-sm font-bold text-white">
              {post.category}
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">{post.title}</h1>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/78">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <UserRound className="h-4 w-4" />
                {post.author ?? "Ban truyền thông ngành"}
              </span>
              <span>{getSectionLabel(post.section)} / {getPlacementLabel(post.placement)}</span>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.72fr_0.28fr] lg:px-8">
            <div className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-6 md:p-10">
              <p className="text-xl font-semibold leading-8 text-[#2E2E2E]">{post.summary}</p>
              <div className="mt-8 grid gap-5 text-base leading-8 text-[#4A4A4A]">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <aside className="rounded-md bg-[#F5EFE6] p-6">
              <p className="text-sm font-bold uppercase text-[#8B5A2B]">Gợi ý quản trị</p>
              <p className="mt-3 text-sm leading-6 text-[#4A2C1A]">
                Bài viết này có thể được thêm từ trang quản trị. Khi cần vận hành công khai, hãy nối Supabase/CMS để phân quyền và upload ảnh thật.
              </p>
              <Link href="/quan-tri" className="mt-5 inline-flex text-sm font-bold text-[#0F766E]">
                Mở trang quản trị
              </Link>
            </aside>
          </div>
        </section>
      </article>

      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-[#0F766E]">Bài viết liên quan</p>
              <h2 className="mt-3 text-3xl font-bold text-[#2E2E2E]">Tiếp tục theo dõi hoạt động ngành</h2>
            </div>
            <Link href="/hoat-dong" className="text-sm font-bold text-[#8B5A2B]">
              Xem tất cả
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <NewsCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

function getSectionLabel(section: string | undefined) {
  const labels: Record<string, string> = {
    "hoat-dong": "Hoạt động",
    "nghien-cuu": "Nghiên cứu",
    "tuyen-sinh": "Tuyển sinh",
    "doanh-nghiep": "Doanh nghiệp",
  };

  return labels[section ?? "hoat-dong"] ?? "Hoạt động";
}

function getPlacementLabel(placement: string | undefined) {
  const labels: Record<string, string> = {
    "tong-quan": "Tổng quan",
    "hop-tac": "Hợp tác",
    "doi-tac": "Đối tác",
    "tuyen-dung": "Tuyển dụng / Thực tập",
    "dat-hang-nghien-cuu": "Đặt hàng nghiên cứu",
  };

  return labels[placement ?? "tong-quan"] ?? "Tổng quan";
}
