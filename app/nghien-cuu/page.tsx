import type { Metadata } from "next";
import { Cpu, FlaskConical, Leaf, RadioTower, Recycle, ThermometerSun } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import { NewsCard } from "@/components/NewsCard";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { getHeroImages, getPublishedPosts, getSiteSettings } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Nghiên cứu và dự án",
  description:
    "Đề tài nghiên cứu, công bố khoa học, dự án sinh viên và chuyển giao công nghệ ngành gỗ.",
};

export const dynamic = "force-dynamic";

const defaultHeroImage = "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=2200&q=80";

const research = [
  { title: "Vật liệu gỗ", description: "Đánh giá cấu trúc, cơ lý, độ bền và khả năng ứng dụng trong nội thất.", icon: Leaf },
  { title: "Sấy gỗ", description: "Tối ưu chu trình sấy, giảm nứt nẻ, cong vênh và tiêu hao năng lượng.", icon: ThermometerSun },
  { title: "Biến tính gỗ", description: "Cải thiện độ bền, khả năng chống ẩm và ổn định kích thước vật liệu.", icon: FlaskConical },
  { title: "Composite tự nhiên", description: "Khai thác xơ dừa, mùn cưa, sợi tự nhiên cho vật liệu mới.", icon: Recycle },
  { title: "AI/IoT trong chế biến gỗ", description: "Giám sát thiết bị, dữ liệu chất lượng và cảnh báo vận hành.", icon: RadioTower },
  { title: "Sản xuất thông minh", description: "Liên kết CAD/CAM/CNC, dữ liệu đơn hàng và kiểm soát chất lượng.", icon: Cpu },
];

export default async function ResearchPage() {
  const [posts, settings] = await Promise.all([getPublishedPosts("nghien-cuu"), getSiteSettings()]);
  const heroImages = getHeroImages(settings, "nghien-cuu", defaultHeroImage);

  return (
    <>
      <PageHero
        eyebrow="Nghiên cứu & dự án"
        title="Nghiên cứu ứng dụng cho vật liệu, công nghệ và sản xuất thông minh"
        description="Trang tập hợp đề tài nghiên cứu, công bố khoa học, dự án sinh viên và hướng chuyển giao công nghệ cho doanh nghiệp."
        images={heroImages}
      />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Hướng nghiên cứu" title="Các chủ đề ưu tiên phát triển" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {research.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {["Đề tài nghiên cứu", "Công bố khoa học", "Chuyển giao công nghệ"].map((title) => (
            <article key={title} className="rounded-md border border-[#E6DDD0] bg-white p-6">
              <h2 className="text-xl font-bold text-[#2E2E2E]">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-[#5A5A5A]">
                Khu vực này sẵn sàng kết nối CMS để cập nhật danh sách, file minh chứng và hình ảnh dự án.
              </p>
            </article>
          ))}
        </div>
      </section>
      {posts.length ? (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Bài viết nghiên cứu" title="Nội dung được gắn mục Nghiên cứu" />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
