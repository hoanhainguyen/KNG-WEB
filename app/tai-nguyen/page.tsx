import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ResourceExplorer } from "@/components/ResourceExplorer";
import { SectionTitle } from "@/components/SectionTitle";
import { resourceAudiences, resources, resourceTopics } from "@/data/resources";
import { getHeroImages, getSiteSettings } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Tài nguyên kỹ thuật",
  description:
    "Tra cứu hướng dẫn kỹ thuật, checklist, case study và tài liệu học tập ngành Kỹ nghệ Gỗ và Nội thất.",
};

export const dynamic = "force-dynamic";

const defaultHeroImage = "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=2200&q=80";

export default async function ResourcesPage() {
  const settings = await getSiteSettings();
  const heroImages = getHeroImages(settings, "tai-nguyen", defaultHeroImage);

  return (
    <>
      <PageHero
        eyebrow="Tài nguyên kỹ thuật"
        title="Resource hub cho học sinh, sinh viên và doanh nghiệp"
        description="Tài liệu được nhóm theo đối tượng và chủ đề: thiết kế sản phẩm, xưởng thực hành, vật liệu, CAD/CAM/CNC và vật liệu bền vững."
        images={heroImages}
      />
      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Tra cứu"
            title="Tìm tài liệu theo nhu cầu"
            description="Cấu trúc này có thể mở rộng thành thư viện tài liệu, video hướng dẫn, bài viết kỹ thuật hoặc file tải xuống khi kết nối CMS."
          />
          <div className="mt-10">
            <ResourceExplorer
              resources={resources}
              audiences={resourceAudiences}
              topics={resourceTopics}
            />
          </div>
        </div>
      </section>
    </>
  );
}
