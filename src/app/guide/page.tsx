import type { Metadata } from "next";
import { GuideContent } from "@/components/guide-content";

export const metadata: Metadata = {
  title: "Hướng dẫn",
  description:
    "Hướng dẫn từ A–Z cách tải, giải nén, cài đặt gói kỹ năng AI (.zip) và cấu hình máy chủ MCP.",
};

export default function GuidePage() {
  return <GuideContent />;
}
