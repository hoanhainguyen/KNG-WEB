import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";

type CTASectionProps = {
  title?: string;
  description?: string;
};

export function CTASection({
  title = "Sẵn sàng tìm hiểu ngành Kỹ nghệ Gỗ và Nội thất?",
  description = "Gửi thông tin tư vấn để nhận lộ trình học, cơ hội nghề nghiệp và lịch tham quan xưởng thực hành.",
}: CTASectionProps) {
  return (
    <section className="bg-[#243427] py-16 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-white/78">{description}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink href="/tuyen-sinh" variant="light">
            Đăng ký tư vấn <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/doanh-nghiep" variant="secondary">
            Hợp tác doanh nghiệp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
