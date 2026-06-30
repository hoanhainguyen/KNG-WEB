import type { StudentProject } from "@/types/content";

export const projects: StudentProject[] = [
  {
    title: "Bàn học thông minh từ gỗ cao su",
    slug: "ban-hoc-thong-minh-tu-go-cao-su",
    category: "Sản phẩm gỗ",
    student: "Nguyễn Minh Khang",
    advisor: "ThS. Le Hoang Nam",
    material: "Gỗ cao su ghép thanh",
    technology: "Cắt CNC, sơn phủ PU, lắp ráp module",
    year: "2026",
    description:
      "Mẫu bàn học có khay lưu trữ ẩn, chân lắp nhanh và mặt bàn tối ưu cho không gian nhỏ.",
    image:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Thiết kế nội thất căn hộ nhỏ",
    slug: "thiet-ke-noi-that-can-ho-nho",
    category: "Thiết kế nội thất",
    student: "Tran Hoai An",
    advisor: "ThS. Pham Thuy Linh",
    material: "MDF chống ẩm, veneer sồi",
    technology: "SketchUp, Enscape, bộ hồ sơ thi công",
    year: "2026",
    description:
      "Giải pháp nội thất tích hợp cho căn hộ 45m2 với hệ tủ đa năng và ánh sáng tự nhiên.",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Ghế thư giãn bằng gỗ uốn cong",
    slug: "ghe-thu-gian-bang-go-uon-cong",
    category: "Sản phẩm gỗ",
    student: "Le Quoc Huy",
    advisor: "TS. Nguyen Thanh Binh",
    material: "Veneer tre ép lớp",
    technology: "Khuôn ép, uốn cong, hoàn thiện dầu lau",
    year: "2025",
    description:
      "Thiết kế ghế có đường cong công thái học, khai thác tính đàn hồi của vật liệu ép lớp.",
    image:
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Tủ đa năng cho không gian nhỏ",
    slug: "tu-da-nang-cho-khong-gian-nho",
    category: "Thiết kế nội thất",
    student: "Do My Duyen",
    advisor: "ThS. Vo Thanh Son",
    material: "Plywood phủ laminate",
    technology: "CAD, bản lề giảm chấn, gia công cánh tủ",
    year: "2025",
    description:
      "Hệ tủ kết hợp bàn làm việc gấp, kệ trang trí và khoang lưu trữ đồ dùng hằng ngày.",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Mặt dựng trang trí gia công CNC",
    slug: "mat-dung-trang-tri-gia-cong-cnc",
    category: "Dự án CNC",
    student: "Pham Anh Tuan",
    advisor: "ThS. Dang Huu Phuoc",
    material: "MDF phủ melamine",
    technology: "ArtCAM, CNC router, phay relief",
    year: "2026",
    description:
      "Mẫu mặt dựng có họa tiết tham số dùng cho showroom và không gian thương mại.",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Composite từ xơ dừa và mùn cưa",
    slug: "composite-tu-xo-dua-va-mun-cua",
    category: "Vật liệu mới",
    student: "Huynh Nhat Vy",
    advisor: "TS. Tran Van Duc",
    material: "Xơ dừa, mùn cưa, nhựa nền sinh học",
    technology: "Ép nhiệt, thử cơ lý, đánh giá độ hút ẩm",
    year: "2025",
    description:
      "Thử nghiệm vật liệu tấm nhẹ từ phụ phẩm nông nghiệp và phụ phẩm ngành gỗ.",
    image:
      "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=1400&q=80",
  },
];

export const projectCategories = [
  "Tất cả",
  "Sản phẩm gỗ",
  "Thiết kế nội thất",
  "Mô hình 3D",
  "Dự án CNC",
  "Vật liệu mới",
];
