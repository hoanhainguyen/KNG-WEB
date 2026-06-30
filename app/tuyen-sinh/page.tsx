import type { Metadata } from "next";
import { AdmissionForm } from "@/components/AdmissionForm";
import { NewsCard } from "@/components/NewsCard";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { faqs } from "@/data/faqs";
import { projects } from "@/data/projects";
import { getHeroImages, getPublishedPosts, getSiteSettings } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Tuyển sinh",
  description:
    "Landing page tuyển sinh ngành Kỹ nghệ Gỗ và Nội thất: học gì, ra trường làm gì, thực hành ra sao và đăng ký tư vấn.",
};

export const dynamic = "force-dynamic";

const defaultHeroImage = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=80";

const reasons = [
  "Học thiết kế, vật liệu và công nghệ sản xuất trong cùng một chương trình.",
  "Được thực hành tại xưởng, phòng CNC, phòng vật liệu và không gian trưng bày.",
  "Có sản phẩm thật để xây dựng portfolio khi đi thực tập hoặc phỏng vấn.",
  "Kết nối doanh nghiệp trong lĩnh vực gỗ, nội thất, vật liệu và sản xuất.",
];

export default async function AdmissionPage() {
  const [posts, settings] = await Promise.all([getPublishedPosts("tuyen-sinh"), getSiteSettings()]);
  const heroImages = getHeroImages(settings, "tuyen-sinh", defaultHeroImage);

  return (
    <>
      <PageHero
        eyebrow="Tuyển sinh"
        title="Học Kỹ nghệ Gỗ và Nội thất để làm chủ thiết kế, vật liệu và sản xuất"
        description="Landing page tập trung chuyển đổi: giải thích vì sao chọn ngành, học gì, ra trường làm gì, thực hành ra sao và form đăng ký tư vấn."
        images={heroImages}
      />
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <SectionTitle eyebrow="Vì sao chọn ngành?" title="Một ngành học có sản phẩm thật và thị trường rõ" />
            <div className="mt-8 grid gap-4">
              {reasons.map((reason, index) => (
                <div key={reason} className="flex gap-4 rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#6B7A40] text-sm font-bold text-white">{index + 1}</span>
                  <p className="font-semibold leading-7 text-[#2E2E2E]">{reason}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle eyebrow="Đăng ký tư vấn" title="Nhận thông tin lộ trình học và cơ hội nghề nghiệp" />
            <div className="mt-8">
              <AdmissionForm />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Thực hành" title="Sinh viên học qua sản phẩm, dự án và hình ảnh thực tế" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
      {posts.length ? (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Thông tin tuyển sinh" title="Bài viết được gắn mục Tuyển sinh" />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="FAQ" title="Câu hỏi thường gặp" align="center" />
          <div className="mt-10 grid gap-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-5">
                <summary className="cursor-pointer font-bold text-[#2E2E2E]">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-[#5A5A5A]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
