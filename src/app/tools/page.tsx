import type { Metadata } from "next";
import { ToolsWorkbench } from "@/components/tools-workbench";

export const metadata: Metadata = {
  title: "Công cụ",
  description:
    "Xưởng công cụ chạy trực tiếp trên trình duyệt: đóng gói kỹ năng AI ra file .zip, ước lượng Token và tạo cấu hình mcp_config.json.",
};

export default function ToolsPage() {
  return <ToolsWorkbench />;
}
