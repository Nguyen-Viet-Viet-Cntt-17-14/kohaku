import type { Metadata } from "next";
import { SettingsPanel } from "@/components/settings-panel";

export const metadata: Metadata = {
  title: "Tùy chọn",
  description:
    "Tùy chỉnh ngôn ngữ, giao diện Sáng/Tối, mật độ bố cục và hiệu ứng chuyển động trên Kohaku.",
};

export default function SettingsPage() {
  return <SettingsPanel />;
}
