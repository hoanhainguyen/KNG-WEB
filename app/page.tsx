import { Building2, GraduationCap, Handshake, Wrench } from "lucide-react";
import Image from "next/image";
import { AdmissionForm } from "@/components/AdmissionForm";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { HeroSection } from "@/components/HeroSection";
import { NewsCard } from "@/components/NewsCard";
import { PartnerLogo } from "@/components/PartnerLogo";
import { ProgramCard } from "@/components/ProgramCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ResourceExplorer } from "@/components/ResourceExplorer";
import { SectionTitle } from "@/components/SectionTitle";
import { partners } from "@/data/partners";
import { programs } from "@/data/programs";
import { resourceAudiences, resources, resourceTopics } from "@/data/resources";
import { getPublishedPosts, getPublishedProjects } from "@/lib/content-store";

const strengths = [
  {
    title: "Thực hành trong xưởng",
    description:
      "Sinh viên học qua sản phẩm thật, máy thật và quy trình sản xuất gần với doanh nghiệp.",
    icon: Wrench,
  },
  {
    title: "Kết hợp thiết kế và công nghệ",
    description:
      "Từ phác thảo ý tưởng đến CAD/CAM/CNC, hồ sơ kỹ thuật và hoàn thiện sản phẩm.",
    icon: GraduationCap,
  },
  {
    title: "Kết nối doanh nghiệp",
    description:
      "Tham quan, thực tập, seminar và đặt hàng đồ án từ mạng lưới doanh nghiệp ngành gỗ.",
    icon: Handshake,
  },
  {
    title: "Hồ sơ năng lực số",
    description:
      "Gallery sản phẩm, nghiên cứu và hoạt động giúp phụ huynh, học sinh, doanh nghiệp dễ theo dõi.",
    icon: Building2,
  },
];

const informationPillars = [
  {
    title: "Học ngành này",
    description: "Tổng quan chương trình, môn học mẫu, chuẩn đầu ra và lộ trình kỹ năng.",
    href: "/dao-tao",
  },
  {
    title: "Xem sản phẩm thật",
    description: "Đồ án thiết kế, sản phẩm gỗ, mô hình CNC và vật liệu mới của sinh viên.",
    href: "/san-pham-sinh-vien",
  },
  {
    title: "Tìm tài nguyên kỹ thuật",
    description: "Checklist, hướng dẫn, case study và tài liệu nhập môn cho từng đối tượng.",
    href: "#tai-nguyen",
  },
  {
    title: "Kết nối doanh nghiệp",
    description: "Hợp tác đào tạo, thực tập, tuyển dụng và đặt hàng nghiên cứu ứng dụng.",
    href: "/doanh-nghiep",
  },
];

const studioMoments = [
  {
    title: "Xưởng thực hành",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Thiết kế nội thất 3D",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "CNC và sản xuất số",
    image:
      "https://images.unsplash.com/photo-1565089984689-0d973566b1bb?auto=format&fit=crop&w=1400&q=80",
  },
];

export const dynamic = "force-dynamic";

export default async function Home() {
  const [posts, projects] = await Promise.all([
    getPublishedPosts("hoat-dong"),
    getPublishedProjects(),
  ]);

  return (
    <>
      <HeroSection />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Tổng quan"
            title="Một cổng truyền thông chuyên ngành, không chỉ là trang giới thiệu"
            description="Website tập trung vào bằng chứng đào tạo: xưởng thực hành, sản phẩm sinh viên, năng lực nghiên cứu, tin hoạt động và mạng lưới doanh nghiệp."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {informationPillars.map((pillar) => (
              <a
                key={pillar.title}
                href={pillar.href}
                className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-5 transition hover:-translate-y-1 hover:border-[#8B5A2B]/55 hover:bg-[#F5EFE6]"
              >
                <h3 className="text-lg font-bold text-[#2E2E2E]">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5A5A5A]">{pillar.description}</p>
              </a>
            ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#17211A] py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div className="self-center">
            <p className="text-sm font-bold uppercase text-[#FFE2B7]">Một ngày học trong studio</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Học bằng mắt, bằng tay và bằng sản phẩm thật
            </h2>
            <p className="mt-5 text-base leading-7 text-white/76">
              Người trẻ cần thấy mình sẽ làm gì trong ngành. Dải hình ảnh này đặt xưởng, thiết kế 3D và công nghệ CNC ngay trên trang chủ để tạo cảm giác thực tế, năng động và có định hướng nghề nghiệp.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {studioMoments.map((moment, index) => (
              <article
                key={moment.title}
                className={`relative min-h-72 overflow-hidden rounded-md ${index === 1 ? "sm:translate-y-8" : ""}`}
              >
                <Image
                  src={moment.image}
                  alt={moment.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(18,26,20,0.78))]" />
                <p className="absolute bottom-5 left-5 right-5 text-lg font-bold">{moment.title}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Lĩnh vực đào tạo"
            title="Từ vật liệu gỗ đến sản xuất thông minh"
            description="Các mảng học tập được trình bày theo nhu cầu của học sinh, phụ huynh và doanh nghiệp: dễ hiểu, nhiều hình ảnh, rõ kỹ năng đầu ra."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.title} program={program} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Sản phẩm sinh viên"
            title="Sản phẩm thật là bằng chứng mạnh nhất về năng lực đào tạo"
            description="Gallery ưu tiên hình ảnh sản phẩm, vật liệu, công nghệ gia công và thông tin sinh viên thực hiện."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 6).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FBFAF8] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Tin tức & hoạt động"
            title="Workshop, seminar, tham quan doanh nghiệp và sự kiện tuyển sinh"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {posts.slice(0, 4).map((post) => (
              <NewsCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section id="tai-nguyen" className="bg-[#F5EFE6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Tài nguyên kỹ thuật"
            title="Tra cứu hướng dẫn, checklist và case study theo đối tượng"
            description="Pattern thông tin dạng resource hub giúp học sinh, sinh viên và doanh nghiệp tìm nhanh nội dung phù hợp thay vì chỉ đọc các trang giới thiệu tĩnh."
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

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <SectionTitle
              eyebrow="Doanh nghiệp"
              title="Mạng lưới hợp tác cho thực tập, tuyển dụng và đặt hàng đào tạo"
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {partners.slice(0, 4).map((partner) => (
                <PartnerLogo key={partner.name} partner={partner} />
              ))}
            </div>
          </div>
          <div>
            <SectionTitle
              eyebrow="Tư vấn nhanh"
              title="Để lại thông tin tuyển sinh"
              description="Form hiện ghi dữ liệu tạm vào console.log, đã tách sẵn để nối Supabase ở giai đoạn tiếp theo."
            />
            <div className="mt-8">
              <AdmissionForm compact />
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
