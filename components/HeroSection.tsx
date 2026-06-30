import { ArrowRight, Award, PlayCircle, Sparkles } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";

export function HeroSection() {
  return (
    <section className="relative min-h-[700px] overflow-hidden bg-[#17211A] text-white">
      <Image
        src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2200&q=80"
        alt="Sinh viên thực hành trong xưởng gỗ và nội thất"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-66"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,17,0.93),rgba(15,23,17,0.62),rgba(15,118,110,0.22))]" />
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-[linear-gradient(90deg,#8B5A2B,#C77B30,#0F766E,#6B7A40)]" />
      <div className="relative mx-auto flex min-h-[700px] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
            <Sparkles className="mr-2 h-4 w-4 text-[#FFE2B7]" />
            Cổng truyền thông ngành Kỹ nghệ Gỗ và Nội thất
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Đào tạo nguồn nhân lực sáng tạo cho ngành gỗ, nội thất và công nghệ sản xuất hiện đại.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/88">
            Trải nghiệm website theo phong cách portfolio học thuật: nhiều hình ảnh thật, sản phẩm sinh viên nổi bật, tài nguyên kỹ thuật và kết nối doanh nghiệp.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/tuyen-sinh" variant="light">
              Đăng ký tư vấn <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/san-pham-sinh-vien" variant="secondary">
              Xem portfolio sinh viên
            </ButtonLink>
          </div>
          <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
            {["Xưởng thực hành", "CAD/CAM/CNC", "Đối tác doanh nghiệp"].map((item) => (
              <div key={item} className="border-l border-white/35 pl-4">
                <p className="text-sm font-semibold text-white">{item}</p>
                <p className="mt-1 text-sm text-white/75">Học qua dự án thật</p>
              </div>
            ))}
          </div>
          <div className="mt-8 inline-flex items-center gap-3 rounded-md border border-white/20 bg-white/10 px-4 py-3 text-sm text-white/86 backdrop-blur">
            <Award className="h-5 w-5 text-[#FFE2B7]" />
            Portfolio sinh viên, đồ án CNC và vật liệu bền vững được đặt ở trung tâm trải nghiệm.
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 hidden w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 items-center justify-between rounded-md border border-white/20 bg-white/10 px-5 py-4 backdrop-blur md:flex">
        <span className="text-sm text-white/80">
          Cấu trúc thông tin dạng resource hub: học tập, tài nguyên kỹ thuật, case study, sự kiện và form tuyển sinh.
        </span>
        <span className="inline-flex items-center text-sm font-semibold">
          <PlayCircle className="mr-2 h-4 w-4" /> Khám phá ngành
        </span>
      </div>
    </section>
  );
}
