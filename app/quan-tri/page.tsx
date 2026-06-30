import type { Metadata } from "next";
import { AdminContentManager } from "@/components/AdminContentManager";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Quản trị nội dung",
  description:
    "Khu quản trị cơ bản để thêm bài viết, sản phẩm sinh viên và xuất dữ liệu JSON.",
};

export default function AdminPage() {
  return (
    <>
      <PageHero
        eyebrow="Quản trị nội dung"
        title="Thêm bài viết và sản phẩm mà không cần sửa code"
        description="Khu quản trị giai đoạn đầu giúp nhập nội dung nhanh, lưu vào file JSON local và chuẩn bị dữ liệu để chuyển sang Supabase hoặc CMS."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=80"
      />
      <section className="bg-[#F5EFE6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdminContentManager />
        </div>
      </section>
    </>
  );
}
