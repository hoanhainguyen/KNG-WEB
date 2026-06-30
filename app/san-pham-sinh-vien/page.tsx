import type { Metadata } from "next";
import { Camera, Cpu, Hammer, Palette } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { projectCategories } from "@/data/projects";
import { getHeroImages, getPublishedProjects, getSiteSettings } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Sản phẩm sinh viên",
  description:
    "Gallery đồ án thiết kế nội thất, sản phẩm gỗ, mô hình 3D, dự án CNC và vật liệu mới.",
};

const stats = [
  { value: "06", label: "Dự án mẫu" },
  { value: "05", label: "Nhóm danh mục" },
  { value: "3D", label: "Thiết kế và trình bày" },
  { value: "CNC", label: "Gia công số" },
];

const studioHighlights = [
  {
    title: "Sản phẩm thật",
    description: "Ưu tiên ảnh sản phẩm, vật liệu và bối cảnh sử dụng để người xem cảm nhận được tính ứng dụng.",
    icon: Camera,
  },
  {
    title: "Thiết kế có gu",
    description: "Tập trung vào công năng, tỉ lệ, màu sắc, bề mặt và câu chuyện sản phẩm.",
    icon: Palette,
  },
  {
    title: "Kỹ thuật xưởng",
    description: "Thể hiện năng lực đọc bản vẽ, chọn liên kết, gia công, lắp ráp và hoàn thiện bề mặt.",
    icon: Hammer,
  },
  {
    title: "Công nghệ số",
    description: "Kết nối mô hình 3D, CAD/CAM, file CNC và quy trình kiểm tra trước khi sản xuất.",
    icon: Cpu,
  },
];

export const dynamic = "force-dynamic";

const defaultHeroImage = "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2200&q=80";

export default async function StudentProjectsPage() {
  const [projects, settings] = await Promise.all([getPublishedProjects(), getSiteSettings()]);
  const heroImages = getHeroImages(settings, "san-pham-sinh-vien", defaultHeroImage);

  return (
    <>
      <PageHero
        eyebrow="Sản phẩm sinh viên"
        title="Portfolio sản phẩm, đồ án và dự án công nghệ"
        description="Không chỉ là gallery ảnh: mỗi dự án cho thấy tư duy thiết kế, vật liệu, công nghệ gia công và cách sinh viên trình bày năng lực nghề nghiệp."
        images={heroImages}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-5">
                <p className="text-3xl font-black text-[#0F766E]">{item.value}</p>
                <p className="mt-2 text-sm font-semibold text-[#4A2C1A]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Studio highlights"
            title="Điều làm portfolio sinh viên cuốn hút hơn"
            description="Giao diện được xây dựng để người trẻ thấy rõ: học ngành này có sản phẩm, có công nghệ, có khả năng trình bày và có lộ trình nghề nghiệp."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {studioHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="rounded-md border border-[#E6DDD0] bg-white p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#17211A] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-lg font-bold text-[#2E2E2E]">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-[#5A5A5A]">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Bộ sưu tập"
            title="Tổ chức sản phẩm theo vật liệu, công nghệ và hướng thiết kế"
            description="Các pill danh mục đang là giao diện tĩnh ở giai đoạn đầu; có thể chuyển thành bộ lọc động khi nối Supabase hoặc CMS."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {projectCategories.map((category, index) => (
              <span
                key={category}
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                  index === 0
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#D8CBB9] bg-[#FBFAF8] text-[#4A2C1A]"
                }`}
              >
                {category}
              </span>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
