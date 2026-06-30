import type { ResourceItem } from "@/types/content";

export const resources: ResourceItem[] = [
  {
    title: "Hướng dẫn đọc bản vẽ kỹ thuật sản phẩm gỗ",
    type: "Hướng dẫn kỹ thuật",
    audience: "Sinh viên",
    topic: "Thiết kế sản phẩm",
    summary:
      "Tài liệu nhập môn giúp sinh viên hiểu kích thước, ký hiệu vật liệu, liên kết và yêu cầu hoàn thiện.",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Checklist an toàn khi thực hành xưởng gỗ",
    type: "Checklist",
    audience: "Sinh viên",
    topic: "Xưởng thực hành",
    summary:
      "Các bước kiểm tra máy, đồ bảo hộ, khu vực thao tác và xử lý tình huống trước khi gia công.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Tổng quan vật liệu gỗ công nghiệp trong nội thất",
    type: "Tài liệu học tập",
    audience: "Học sinh",
    topic: "Vật liệu",
    summary:
      "So sánh MDF, plywood, veneer, laminate và các tiêu chí chọn vật liệu cho đồ án thiết kế.",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Case study: hệ tủ đa năng cho căn hộ nhỏ",
    type: "Case study",
    audience: "Doanh nghiệp",
    topic: "Thiết kế nội thất",
    summary:
      "Phân tích quá trình từ khảo sát nhu cầu, concept, hồ sơ sản xuất đến lắp ráp sản phẩm mẫu.",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Quy trình chuẩn bị file gia công CNC",
    type: "Hướng dẫn kỹ thuật",
    audience: "Sinh viên",
    topic: "CAD/CAM/CNC",
    summary:
      "Các bước kiểm tra vector, chọn dao, mô phỏng đường chạy và xuất file cho máy CNC router.",
    image:
      "https://images.unsplash.com/photo-1565089984689-0d973566b1bb?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Vật liệu composite từ phụ phẩm nông nghiệp",
    type: "Nghiên cứu ứng dụng",
    audience: "Doanh nghiệp",
    topic: "Vật liệu bền vững",
    summary:
      "Hướng nghiên cứu dùng xơ dừa, mùn cưa và nhựa nền sinh học cho sản phẩm tấm nhẹ.",
    image:
      "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=1400&q=80",
  },
];

export const resourceAudiences = ["Tất cả", "Học sinh", "Sinh viên", "Doanh nghiệp"];

export const resourceTopics = [
  "Tất cả",
  "Thiết kế sản phẩm",
  "Xưởng thực hành",
  "Vật liệu",
  "Thiết kế nội thất",
  "CAD/CAM/CNC",
  "Vật liệu bền vững",
];
