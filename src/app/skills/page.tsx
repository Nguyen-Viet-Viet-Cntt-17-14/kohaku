import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/catalog-explorer";
import { CATALOG_INDEX } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Thư viện kỹ năng",
  description:
    "Tải về gói kỹ năng AI (.zip), xem bộ quy trình phối hợp, tiện ích mở rộng và mẫu cấu hình máy chủ MCP trên Kohaku.",
};

export default function SkillsPage() {
  return <CatalogExplorer catalog={CATALOG_INDEX} />;
}
