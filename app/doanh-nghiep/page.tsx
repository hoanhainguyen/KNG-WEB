import type { Metadata } from "next";
import { Handshake, Lightbulb, UserCheck } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { NewsCard } from "@/components/NewsCard";
import { PageHero } from "@/components/PageHero";
import { PartnerLogo } from "@/components/PartnerLogo";
import { SectionTitle } from "@/components/SectionTitle";
import { getHeroImages, getPublishedPartners, getPublishedPosts, getSiteSettings } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Doanh nghiệp",
  description:
    "Đối tác doanh nghiệp, hợp tác đào tạo, thực tập, tuyển dụng và đặt hàng nghiên cứu ngành gỗ - nội thất.",
};

export const dynamic = "force-dynamic";

const cooperation = [
  { title: "Hợp tác đào tạo", description: "Doanh nghiệp cùng xây dựng chuyên đề, workshop, chuyến tham quan và tiêu chuẩn kỹ năng.", icon: Handshake },
  { title: "Thực tập & tuyển dụng", description: "Kết nối sinh viên với vị trí thực tập, vận hành CNC, thiết kế, QC và giám sát sản xuất.", icon: UserCheck },
  { title: "Đặt hàng nghiên cứu", description: "Tiếp nhận đề bài vật liệu, sản phẩm mẫu, tối ưu quy trình và chuyển giao công nghệ.", icon: Lightbulb },
];

const defaultHeroImage = "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=80";

export default async function BusinessPage() {
  const [posts, partners, settings] = await Promise.all([
    getPublishedPosts("doanh-nghiep"),
    getPublishedPartners(),
    getSiteSettings(),
  ]);
  const heroImages = getHeroImages(settings, "doanh-nghiep", defaultHeroImage);
  const cooperationPosts = posts.filter((post) => post.placement === "hop-tac");
  const partnerPosts = posts.filter((post) => post.placement === "doi-tac");
  const recruitmentPosts = posts.filter((post) => post.placement === "tuyen-dung");
  const researchOrderPosts = posts.filter((post) => post.placement === "dat-hang-nghien-cuu");
  const generalPosts = posts.filter((post) => !post.placement || post.placement === "tong-quan");

  return (
    <>
      <PageHero
        eyebrow="Doanh nghiệp"
        title="Cầu nối giữa đào tạo, sản phẩm sinh viên và nhu cầu thị trường"
        description="Trang doanh nghiệp giúp giới thiệu đối tác, chương trình hợp tác, thực tập, tuyển dụng và đặt hàng nghiên cứu."
        images={heroImages}
      />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Hợp tác" title="Các hình thức kết nối chính" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {cooperation.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
          <BusinessPostGroup posts={cooperationPosts} title="Bài viết thuộc phần Hợp tác" />
        </div>
      </section>
      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Đối tác" title="Logo grid doanh nghiệp ngành gỗ và nội thất" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <PartnerLogo key={partner.name} partner={partner} />
            ))}
          </div>
          <BusinessPostGroup posts={partnerPosts} title="Bài viết thuộc phần Đối tác" />
        </div>
      </section>
      {recruitmentPosts.length || researchOrderPosts.length ? (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Cơ hội doanh nghiệp" title="Tuyển dụng, thực tập và đặt hàng nghiên cứu" />
            <BusinessPostGroup posts={recruitmentPosts} title="Tuyển dụng / Thực tập" compact />
            <BusinessPostGroup posts={researchOrderPosts} title="Đặt hàng nghiên cứu" compact />
          </div>
        </section>
      ) : null}
      {generalPosts.length ? (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Bài viết doanh nghiệp" title="Nội dung tổng quan trong mục Doanh nghiệp" />
            <BusinessPostGroup posts={generalPosts} title="Tổng quan" compact />
          </div>
        </section>
      ) : null}
      <CTASection
        title="Doanh nghiệp cần tuyển dụng hoặc đặt hàng đề tài?"
        description="Kết nối với ngành để tổ chức workshop, nhận sinh viên thực tập, đồng hướng dẫn đồ án hoặc đặt hàng nghiên cứu ứng dụng."
      />
    </>
  );
}

function BusinessPostGroup({
  posts,
  title,
  compact = false,
}: {
  posts: Awaited<ReturnType<typeof getPublishedPosts>>;
  title: string;
  compact?: boolean;
}) {
  if (!posts.length) {
    return null;
  }

  return (
    <div className={compact ? "mt-10" : "mt-12"}>
      <h3 className="text-xl font-bold text-[#2E2E2E]">{title}</h3>
      <div className="mt-5 grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <NewsCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
