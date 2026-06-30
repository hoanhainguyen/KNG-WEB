import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { ProgramCard } from "@/components/ProgramCard";
import { SectionTitle } from "@/components/SectionTitle";
import { careerPaths, curriculum, programs } from "@/data/programs";
import { getHeroImages, getSiteSettings } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Đào tạo",
  description: "Chương trình đào tạo, môn học mẫu, chuẩn đầu ra và cơ hội nghề nghiệp ngành Kỹ nghệ Gỗ và Nội thất.",
};

export const dynamic = "force-dynamic";

const defaultHeroImage = "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=2200&q=80";

export default async function TrainingPage() {
  const settings = await getSiteSettings();
  const heroImages = getHeroImages(settings, "dao-tao", defaultHeroImage);

  return (
    <>
      <PageHero
        eyebrow="Đào tạo"
        title="Chương trình học dễ hiểu, rõ kỹ năng và gắn với nghề nghiệp"
        description="Lộ trình đào tạo kết hợp kiến thức cơ sở ngành, thực hành gia công gỗ, thiết kế nội thất, CAD/CAM/CNC và quản lý sản xuất."
        images={heroImages}
      />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Nhóm kiến thức" title="Các mảng đào tạo trọng tâm" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.title} program={program} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionTitle
            eyebrow="Môn học mẫu"
            title="Lộ trình học theo từng năm"
            description="Brief Word đề xuất trình bày rõ sinh viên học gì ở từng giai đoạn để phụ huynh và học sinh nắm nhanh giá trị chương trình."
          />
          <div className="grid gap-5">
            {curriculum.map((item) => (
              <article key={item.year} className="rounded-md border border-[#E6DDD0] bg-white p-6">
                <p className="text-sm font-semibold uppercase text-[#6B7A40]">{item.year}</p>
                <h3 className="mt-2 text-xl font-bold text-[#2E2E2E]">{item.focus}</h3>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {item.subjects.map((subject) => (
                    <li key={subject} className="flex gap-2 text-sm text-[#4A2C1A]">
                      <BadgeCheck className="h-5 w-5 shrink-0 text-[#C77B30]" /> {subject}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Cơ hội nghề nghiệp"
            title="Ra trường có thể tham gia nhiều vị trí trong chuỗi giá trị gỗ - nội thất"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careerPaths.map((career) => (
              <div key={career} className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-5 font-semibold text-[#2E2E2E]">
                {career}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
