import {
  BadgeCheck,
  Blocks,
  Box,
  DraftingCompass,
  Factory,
  Gauge,
} from "lucide-react";
import type { CurriculumYear, Program } from "@/types/content";

export const programs: Program[] = [
  {
    title: "Công nghệ chế biến gỗ",
    description:
      "Nắm vững tính chất vật liệu, quy trình xẻ, sấy, ghép, ép và hoàn thiện sản phẩm gỗ.",
    outcomes: ["Vận hành thiết bị xưởng", "Tối ưu quy trình sản xuất", "Kiểm soát an toàn lao động"],
    icon: Factory,
  },
  {
    title: "Thiết kế sản phẩm gỗ",
    description:
      "Phát triển ý tưởng thành sản phẩm nội thất có tính thẩm mỹ, công năng và khả năng sản xuất.",
    outcomes: ["Phác thảo ý tưởng", "Làm prototype", "Đọc bản vẽ kỹ thuật"],
    icon: DraftingCompass,
  },
  {
    title: "Thiết kế nội thất 3D",
    description:
      "Ứng dụng phần mềm 3D để thiết kế không gian sống, thương mại và trưng bày sản phẩm.",
    outcomes: ["Dựng phối cảnh", "Trình bày concept", "Lập hồ sơ thiết kế"],
    icon: Box,
  },
  {
    title: "CAD/CAM/CNC",
    description:
      "Kết nối thiết kế số với gia công chính xác trên máy CNC trong sản xuất đồ gỗ hiện đại.",
    outcomes: ["Lập trình đường chạy dao", "Mô phỏng gia công", "Kiểm tra sai số"],
    icon: Gauge,
  },
  {
    title: "Vật liệu gỗ và composite",
    description:
      "Nghiên cứu vật liệu gỗ công nghiệp, composite từ sợi tự nhiên và giải pháp bền vững.",
    outcomes: ["Đánh giá vật liệu", "Thử nghiệm mẫu", "Đề xuất ứng dụng"],
    icon: Blocks,
  },
  {
    title: "Quản lý chất lượng",
    description:
      "Tổ chức sản xuất, kiểm tra chất lượng, tiêu chuẩn hóa sản phẩm và cải tiến quy trình.",
    outcomes: ["Lập checklist QC", "Đọc tiêu chuẩn", "Giám sát sản xuất"],
    icon: BadgeCheck,
  },
];

export const curriculum: CurriculumYear[] = [
  {
    year: "Năm 1",
    focus: "Nền tảng vật liệu, bản vẽ và thực hành xưởng cơ bản.",
    subjects: ["Vật liệu gỗ", "Vẽ kỹ thuật", "An toàn lao động", "Máy và thiết bị chế biến gỗ", "Gia công gỗ cơ bản"],
  },
  {
    year: "Năm 2",
    focus: "Thiết kế sản phẩm, nội thất 3D và công nghệ gia công số.",
    subjects: ["Thiết kế sản phẩm gỗ", "Thiết kế nội thất 3D", "CNC trong sản xuất đồ gỗ", "Quản lý chất lượng", "Đồ án / thực tập doanh nghiệp"],
  },
];

export const careerPaths = [
  "Kỹ thuật viên sản xuất đồ gỗ",
  "Nhân viên thiết kế nội thất",
  "Nhân viên vận hành CNC",
  "Nhân viên QC sản phẩm gỗ",
  "Giám sát sản xuất",
  "Tư vấn thiết kế và thi công nội thất",
];
