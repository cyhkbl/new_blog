import type { Metadata } from "next";

import ToolsContent from "@/components/ToolsContent";

export const metadata: Metadata = {
  title: "小工具 · 空白棱的小站",
  description: "空白棱的小工具",
};

export default function ToolsPage() {
  return <ToolsContent />;
}
