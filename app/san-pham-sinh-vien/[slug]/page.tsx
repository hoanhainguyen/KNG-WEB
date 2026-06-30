import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Cpu, Layers, Ruler, Sparkles, UserRound } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { getPublishedProjects } from "@/lib/content-store";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamic = "force-dynamic";

export async function generateMetadata(
  props: PageProps<"/san-pham-sinh-vien/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const allProjects = await getPublishedProjects();
  const project = allProjects.find((item) => item.slug === slug);

  return {
    title: project?.title ?? "Sản phẩm sinh viên",
    description: project?.description,
  };
}

export default async function ProjectDetailPage(
  props: PageProps<"/san-pham-sinh-vien/[slug]">,
) {
  const { slug } = await props.params;
  const allProjects = await getPublishedProjects();
  const project = allProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = allProjects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  const facts = [
    { label: "Sinh viên", value: project.student, icon: UserRound },
    { label: "Giảng viên", value: project.advisor, icon: BadgeCheck },
    { label: "Vật liệu", value: project.material, icon: Layers },
    { label: "Công nghệ", value: project.technology, icon: Cpu },
    { label: "Năm thực hiện", value: project.year, icon: Ruler },
  ];

  const process = [
    "Khảo sát nhu cầu sử dụng và bối cảnh không gian",
    "Phác thảo concept, chọn vật liệu và dựng mô hình",
    "Chuẩn bị bản vẽ kỹ thuật, file CNC và thử nghiệm chi tiết",
    "Hoàn thiện bề mặt, lắp ráp, chụp ảnh và trình bày portfolio",
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-[#17211A] text-white">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-34"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,26,20,0.96),rgba(18,26,20,0.70),rgba(15,118,110,0.28))]" />
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-[linear-gradient(90deg,#8B5A2B,#C77B30,#0F766E,#6B7A40)]" />
        <div className="relative mx-auto grid min-h-[720px] max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div className="self-center">
            <Link
              href="/san-pham-sinh-vien"
              className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/88 backdrop-blur transition hover:bg-white/18"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại gallery
            </Link>
            <p className="mt-8 inline-flex rounded-full bg-[#0F766E] px-4 py-2 text-sm font-bold text-white">
              {project.category}
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/84">
              {project.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Portfolio", "Thực hành xưởng", "Thiết kế ứng dụng"].map((tag) => (
                <span key={tag} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/86">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="self-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-white/18 bg-white/8 shadow-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute left-5 top-5 rounded-full bg-white/94 px-4 py-2 text-sm font-black text-[#4A2C1A]">
                {project.year}
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-md bg-white/92 p-4 text-[#2E2E2E] backdrop-blur">
                <p className="flex items-center gap-2 text-sm font-bold text-[#0F766E]">
                  <Sparkles className="h-4 w-4" />
                  Dự án nổi bật trong portfolio sinh viên
                </p>
                <p className="mt-2 text-sm leading-6 text-[#5A5A5A]">
                  Tập trung vào công năng, vật liệu, kỹ thuật gia công và cách trình bày sản phẩm hoàn thiện.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase text-[#0F766E]">Hồ sơ dự án</p>
            <h2 className="mt-3 text-3xl font-bold text-[#2E2E2E] md:text-4xl">
              Từ ý tưởng đến sản phẩm có thể trưng bày
            </h2>
            <p className="mt-5 text-base leading-7 text-[#5A5A5A]">
              Trang chi tiết được thiết kế như một case study ngắn để người xem trẻ dễ hiểu sản phẩm được làm như thế nào, dùng công nghệ gì và thể hiện năng lực nào của sinh viên.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {facts.map((fact) => {
              const Icon = fact.icon;

              return (
                <article key={fact.label} className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-5">
                  <Icon className="h-6 w-6 text-[#C77B30]" />
                  <p className="mt-4 text-xs font-bold uppercase text-[#8B5A2B]">{fact.label}</p>
                  <p className="mt-2 font-semibold leading-6 text-[#2E2E2E]">{fact.value}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase text-[#6B7A40]">Quy trình thực hiện</p>
            <h2 className="mt-3 text-3xl font-bold text-[#2E2E2E] md:text-4xl">
              Cách sinh viên biến brief thành sản phẩm thật
            </h2>
            <div className="mt-8 grid gap-4">
              {process.map((item, index) => (
                <div key={item} className="flex gap-4 rounded-md border border-[#E6DDD0] bg-white p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0F766E] text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <p className="self-center font-semibold leading-7 text-[#2E2E2E]">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-md bg-[#17211A] p-7 text-white">
            <p className="text-sm font-bold uppercase text-[#FFE2B7]">Kỹ năng thể hiện</p>
            <div className="mt-6 grid gap-3">
              {["Tư duy sản phẩm", "Chọn vật liệu", "Bản vẽ kỹ thuật", "Gia công CNC", "Hoàn thiện bề mặt", "Trình bày portfolio"].map((skill) => (
                <div key={skill} className="rounded-md border border-white/12 bg-white/8 px-4 py-3 text-sm font-semibold text-white/88">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-[#0F766E]">Sản phẩm liên quan</p>
              <h2 className="mt-3 text-3xl font-bold text-[#2E2E2E] md:text-4xl">
                Khám phá thêm portfolio sinh viên
              </h2>
            </div>
            <Link href="/san-pham-sinh-vien" className="text-sm font-bold text-[#8B5A2B] hover:text-[#4A2C1A]">
              Xem tất cả sản phẩm
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {relatedProjects.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Muốn xem thêm sản phẩm và xưởng thực hành?"
        description="Đăng ký tư vấn để nhận lịch tham quan, portfolio sinh viên và thông tin tuyển sinh mới nhất."
      />
    </>
  );
}
