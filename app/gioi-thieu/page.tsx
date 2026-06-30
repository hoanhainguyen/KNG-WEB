import type { Metadata } from "next";
import { Building, Eye, Flag, Microscope, Users } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { teachers } from "@/data/teachers";
import { getHeroImages, getSiteSettings } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Tổng quan, sứ mệnh, tầm nhìn, giảng viên và cơ sở vật chất ngành Kỹ nghệ Gỗ và Nội thất.",
};

export const dynamic = "force-dynamic";

const defaultHeroImage = "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=2200&q=80";

const facilities = [
  "Xưởng gia công gỗ",
  "Phòng thiết kế 3D",
  "Phòng CNC",
  "Phòng vật liệu gỗ",
  "Phòng sơn phủ",
  "Khu trưng bày sản phẩm",
];

const highlights = [
  { title: "Sứ mệnh", description: "Đào tạo nhân lực thực hành tốt, có tư duy thiết kế và hiểu công nghệ sản xuất hiện đại.", icon: Flag },
  { title: "Tầm nhìn", description: "Trở thành địa chỉ đào tạo, nghiên cứu và chuyển giao uy tín trong lĩnh vực gỗ - nội thất.", icon: Eye },
  { title: "Đội ngũ", description: "Giảng viên kết hợp nền tảng học thuật, kinh nghiệm xưởng và kết nối doanh nghiệp.", icon: Users },
  { title: "Nghiên cứu ứng dụng", description: "Tập trung vật liệu bền vững, CNC, sản xuất thông minh và tối ưu chất lượng.", icon: Microscope },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const heroImages = getHeroImages(settings, "gioi-thieu", defaultHeroImage);

  return (
    <>
      <PageHero
        eyebrow="Giới thiệu"
        title="Bản sắc đào tạo thực hành, sáng tạo và gần với sản xuất"
        description="Ngành Kỹ nghệ Gỗ và Nội thất kết nối kiến thức vật liệu, thiết kế sản phẩm, công nghệ chế biến, CAD/CAM/CNC và quản lý chất lượng."
        images={heroImages}
      />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Tổng quan"
            title="Website là hồ sơ năng lực số của ngành"
            description="Nội dung được tổ chức để người học thấy rõ mình sẽ học gì, thực hành ở đâu, làm được sản phẩm gì và có cơ hội nghề nghiệp ra sao."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionTitle eyebrow="Cơ sở vật chất" title="Không gian học tập gắn với sản phẩm đầu ra" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {facilities.map((facility) => (
                <div key={facility} className="rounded-md border border-[#E6DDD0] bg-white p-5">
                  <Building className="mb-4 h-6 w-6 text-[#8B5A2B]" />
                  <p className="font-bold text-[#2E2E2E]">{facility}</p>
                  <p className="mt-2 text-sm leading-6 text-[#5A5A5A]">
                    Sinh viên học quy trình, thiết bị chính và sản phẩm ứng dụng tại khu vực này.
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle eyebrow="Giảng viên" title="Đội ngũ định hướng bởi dự án và nghiên cứu ứng dụng" />
            <div className="mt-8 grid gap-4">
              {teachers.map((teacher) => (
                <article key={teacher.email} className="rounded-md border border-[#E6DDD0] bg-white p-5">
                  <p className="text-lg font-bold text-[#2E2E2E]">{teacher.name}</p>
                  <p className="mt-1 text-sm font-semibold text-[#6B7A40]">{teacher.title}</p>
                  <p className="mt-3 text-sm text-[#5A5A5A]">{teacher.specialization}</p>
                  <p className="mt-3 text-sm text-[#8B5A2B]">{teacher.email}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
