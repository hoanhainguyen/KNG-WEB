import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { getHeroImages, getSiteSettings } from "@/lib/content-store";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: "Thông tin liên hệ, địa chỉ, email, số điện thoại, bản đồ và form liên hệ ngành Kỹ nghệ Gỗ và Nội thất.",
};

export const dynamic = "force-dynamic";

const defaultHeroImage = "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=80";

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const heroImages = getHeroImages(settings, "lien-he", defaultHeroImage);

  return (
    <>
      <PageHero
        eyebrow="Liên hệ"
        title="Kết nối tuyển sinh, hợp tác doanh nghiệp và truyền thông ngành"
        description="Gửi câu hỏi về chương trình đào tạo, lịch tham quan xưởng, hợp tác doanh nghiệp hoặc nội dung truyền thông."
        images={heroImages}
      />
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <SectionTitle eyebrow="Thông tin" title="Liên hệ trực tiếp" />
            <div className="mt-8 grid gap-4">
              <div className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-5">
                <MapPin className="mb-3 h-6 w-6 text-[#8B5A2B]" />
                <p className="font-semibold text-[#2E2E2E]">{site.address}</p>
              </div>
              <div className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-5">
                <Mail className="mb-3 h-6 w-6 text-[#8B5A2B]" />
                <p className="font-semibold text-[#2E2E2E]">{site.email}</p>
              </div>
              <div className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-5">
                <Phone className="mb-3 h-6 w-6 text-[#8B5A2B]" />
                <p className="font-semibold text-[#2E2E2E]">{site.phone}</p>
              </div>
            </div>
            <div className="mt-6 flex h-56 items-center justify-center rounded-md border border-dashed border-[#8B5A2B]/40 bg-[#F5EFE6] text-sm font-semibold text-[#4A2C1A]">
              Placeholder bản đồ nhúng
            </div>
          </div>
          <div>
            <SectionTitle eyebrow="Form liên hệ" title="Gửi nội dung cần hỗ trợ" />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
