import type { Metadata } from "next";
import { NewsCard } from "@/components/NewsCard";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { getHeroImages, getPublishedPosts, getSiteSettings } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Hoạt động",
  description:
    "Tin tức, workshop, seminar, tham quan doanh nghiệp, cuộc thi sinh viên và sự kiện tuyển sinh.",
};

export const dynamic = "force-dynamic";

const defaultHeroImage = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=2200&q=80";

const tags = [
  "Tin tức",
  "Workshop",
  "Seminar",
  "Tham quan doanh nghiệp",
  "Cuộc thi sinh viên",
  "Tuyển sinh",
];

export default async function ActivitiesPage() {
  const [posts, settings] = await Promise.all([getPublishedPosts("hoat-dong"), getSiteSettings()]);
  const heroImages = getHeroImages(settings, "hoat-dong", defaultHeroImage);

  return (
    <>
      <PageHero
        eyebrow="Hoạt động"
        title="Tin tức, workshop và trải nghiệm doanh nghiệp"
        description="Kênh cập nhật hoạt động học thuật, thực hành, tham quan nhà máy, triển lãm đồ án và sự kiện tuyển sinh."
        images={heroImages}
      />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Danh mục bài viết"
            title="Nội dung được gắn tag để dễ lọc và mở rộng CMS"
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {tags.map((tag) => (
              <span key={tag} className="rounded-full bg-[#F5EFE6] px-4 py-2 text-sm font-semibold text-[#4A2C1A]">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {posts.map((post) => (
              <NewsCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
